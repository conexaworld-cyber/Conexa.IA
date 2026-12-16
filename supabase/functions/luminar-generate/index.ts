import { createClient } from "npm:@supabase/supabase-js@2.120.1";

const BUCKET = "luminar-creative-assets";
const OPENAI_IMAGE_MODEL = "gpt-image-2.6-flare";
const RUNWAY_VIDEO_MODEL = "kling_4_5";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

function reply(status: number, payload: Record<string, unknown>) {
  return new Response(JSON.stringify(payload), { status, headers: corsHeaders });
}

function cleanMessage(value: unknown, fallback: string) {
  if (typeof value !== "string" || !value.trim()) return fallback;
  return value.replace(/[\r\n]+/g, " ").slice(0, 600);
}

function decodeBase64(value: string) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function safetyIdentifier(userId: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(userId));
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function loadLibraryItem(supabase: any, userId: string, itemId: string) {
  const { data, error } = await supabase
    .from("creative_library")
    .select("id,user_id,kind,prompt,media_path,media_name,media_mime_type,media_size")
    .eq("id", itemId)
    .eq("user_id", userId)
    .single();

  if (error || !data) throw new Error("A criação não foi encontrada na sua Biblioteca.");
  return data;
}

async function enforceGenerationLimit(supabase: any, userId: string) {
  const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const { count, error } = await supabase
    .from("creative_generation_jobs")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .gte("created_at", since);
  if (error) throw new Error("Não foi possível validar o limite de gerações.");
  if ((count || 0) >= 5) {
    throw new Error("Limite temporário atingido: aguarde alguns minutos antes de iniciar outra geração.");
  }
}

async function createJob(supabase: any, userId: string, item: any, kind: "image" | "video", provider: string, model: string) {
  if (typeof item.prompt !== "string" || !item.prompt.trim() || item.prompt.length > 32000) {
    throw new Error("O prompt está vazio ou ultrapassa o limite aceito pelo provedor.");
  }
  await enforceGenerationLimit(supabase, userId);
  const { data, error } = await supabase
    .from("creative_generation_jobs")
    .insert({
      user_id: userId,
      library_item_id: item.id,
      kind,
      provider,
      model,
      status: "processing",
    })
    .select("id")
    .single();

  if (error || !data) throw new Error("Não foi possível registrar a geração.");
  return data.id as string;
}

async function updateJob(supabase: any, userId: string, jobId: string, updates: Record<string, unknown>) {
  const { error } = await supabase
    .from("creative_generation_jobs")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", jobId)
    .eq("user_id", userId);

  if (error) throw new Error("Não foi possível atualizar o processamento.");
}

async function signedOutputUrl(supabase: any, path: string) {
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(path, 3600);
  if (error || !data?.signedUrl) throw new Error("Arquivo criado, mas não foi possível gerar uma prévia.");
  return data.signedUrl as string;
}

async function generateImage(supabase: any, userId: string, item: any) {
  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!apiKey) {
    return reply(503, {
      code: "provider_not_configured",
      message: "O provedor de imagem ainda não foi configurado no Supabase.",
      requiredSecret: "OPENAI_API_KEY",
    });
  }

  if (item.kind !== "image") {
    return reply(400, { code: "invalid_creation_type", message: "Selecione uma criação do tipo imagem." });
  }

  const jobId = await createJob(supabase, userId, item, "image", "openai", OPENAI_IMAGE_MODEL);
  let uploadedPath = "";

  try {
    const identifier = await safetyIdentifier(userId);
    let response: Response;

    if (item.media_path && String(item.media_mime_type || "").startsWith("image/")) {
      const { data: sourceFile, error: downloadError } = await supabase.storage.from(BUCKET).download(item.media_path);
      if (downloadError || !sourceFile) throw new Error("Não foi possível acessar a imagem de referência salva.");
      const form = new FormData();
      form.set("model", OPENAI_IMAGE_MODEL);
      form.set("prompt", item.prompt);
      form.set("size", "1024x1024");
      form.set("quality", "medium");
      form.set("output_format", "png");
      form.set("safety_identifier", identifier);
      form.append("image[]", new Blob([await sourceFile.arrayBuffer()], { type: item.media_mime_type }), item.media_name || "produto.png");
      response = await fetch("https://api.openai.com/v1/images/edits", {
        method: "POST",
        headers: { Authorization: "Bearer " + apiKey },
        body: form,
      });
    } else if (!item.media_path) {
      response = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: OPENAI_IMAGE_MODEL,
          prompt: item.prompt,
          n: 1,
          size: "1024x1024",
          quality: "medium",
          output_format: "png",
          safety_identifier: identifier,
        }),
      });
    } else {
      throw new Error("A criação possui um anexo que não é uma imagem de referência.");
    }

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      const providerMessage = cleanMessage(result?.error?.message, "O provedor recusou a solicitação.");
      throw new Error(providerMessage);
    }

    const base64 = result?.data?.[0]?.b64_json;
    if (typeof base64 !== "string" || !base64) throw new Error("O provedor não retornou uma imagem válida.");

    const bytes = decodeBase64(base64);
    uploadedPath = userId + "/generated/" + jobId + ".png";
    const { error: uploadError } = await supabase.storage.from(BUCKET).upload(uploadedPath, bytes, {
      contentType: "image/png",
      cacheControl: "3600",
      upsert: false,
    });
    if (uploadError) throw new Error("A imagem foi gerada, mas não pôde ser salva na Biblioteca.");

    await updateJob(supabase, userId, jobId, {
      status: "succeeded",
      output_path: uploadedPath,
      output_mime_type: "image/png",
      output_size: bytes.byteLength,
      error_message: null,
    });

    return reply(200, {
      jobId,
      status: "succeeded",
      provider: "openai",
      model: OPENAI_IMAGE_MODEL,
      outputUrl: await signedOutputUrl(supabase, uploadedPath),
      message: "Imagem gerada e salva na sua Biblioteca.",
    });
  } catch (error) {
    if (uploadedPath) {
      await supabase.storage.from(BUCKET).remove([uploadedPath]).catch(() => undefined);
    }
    const message = cleanMessage((error as Error)?.message, "Falha ao gerar a imagem.");
    await updateJob(supabase, userId, jobId, { status: "failed", error_message: message }).catch(() => undefined);
    return reply(502, { code: "image_generation_failed", message });
  }
}

async function startVideo(supabase: any, userId: string, item: any) {
  const apiKey = Deno.env.get("RUNWAYML_API_SECRET");
  if (!apiKey) {
    return reply(503, {
      code: "provider_not_configured",
      message: "O provedor de vídeo ainda não foi configurado no Supabase.",
      requiredSecret: "RUNWAYML_API_SECRET",
    });
  }

  if (item.kind !== "video") {
    return reply(400, { code: "invalid_creation_type", message: "Selecione um roteiro do tipo vídeo." });
  }

  if (typeof item.prompt !== "string" || !item.prompt.trim()) {
    return reply(400, { code: "missing_video_prompt", message: "Salve um roteiro de vídeo antes de iniciar a geração." });
  }

  // Kling 4.5 aceita prompts em português de até 22 mil caracteres; usamos margem de segurança.
  if (Array.from(item.prompt).length > 20000) {
    return reply(413, { code: "video_prompt_too_long", message: "O roteiro do vídeo ultrapassa 20 mil caracteres. Encurte o texto e tente novamente." });
  }

  if (!item.media_path || !String(item.media_mime_type || "").startsWith("image/")) {
    return reply(422, {
      code: "reference_image_required",
      message: "Anexe e salve uma imagem do produto antes de gerar o vídeo.",
    });
  }

  const referenceMimeType = String(item.media_mime_type || "").toLowerCase();
  if (!["image/jpeg", "image/png", "image/webp"].includes(referenceMimeType)) {
    return reply(415, { code: "unsupported_reference_format", message: "Use uma imagem JPG, PNG ou WebP como referência para o vídeo." });
  }
  // Runway accepts up to 16 MB for image URLs; leave a margin for storage metadata.
  if (Number(item.media_size || 0) > 15 * 1024 * 1024) {
    return reply(413, { code: "reference_image_too_large", message: "A imagem de referência para vídeo deve ter até 15 MB." });
  }

  const { data: signed, error: signedError } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(item.media_path, 3600);
  if (signedError || !signed?.signedUrl) throw new Error("Não foi possível preparar a imagem de referência.");

  const jobId = await createJob(supabase, userId, item, "video", "runway", RUNWAY_VIDEO_MODEL);
  try {
    const response = await fetch("https://api.dev.runwayml.com/v1/image_to_video", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
        "X-Runway-Version": "2024-11-06",
      },
      body: JSON.stringify({
        model: RUNWAY_VIDEO_MODEL,
        promptImage: signed.signedUrl,
        promptText: item.prompt,
        ratio: "auto_1080p",
        duration: 8,
      }),
    });

    const task = await response.json().catch(() => ({}));
    if (!response.ok || !task?.id) {
      throw new Error(cleanMessage(task?.error || task?.message, "O provedor não aceitou a tarefa de vídeo."));
    }

    await updateJob(supabase, userId, jobId, {
      status: "queued",
      provider_task_id: task.id,
      error_message: null,
    });

    return reply(202, {
      jobId,
      status: "queued",
      provider: "runway",
      model: RUNWAY_VIDEO_MODEL,
      message: "Vídeo enviado para processamento. Consulte o andamento em alguns segundos.",
    });
  } catch (error) {
    const message = cleanMessage((error as Error)?.message, "Falha ao iniciar o vídeo.");
    await updateJob(supabase, userId, jobId, { status: "failed", error_message: message }).catch(() => undefined);
    return reply(502, { code: "video_generation_failed", message });
  }
}

async function pollVideo(supabase: any, userId: string, jobId: string) {
  const apiKey = Deno.env.get("RUNWAYML_API_SECRET");
  if (!apiKey) {
    return reply(503, {
      code: "provider_not_configured",
      message: "O provedor de vídeo ainda não foi configurado no Supabase.",
      requiredSecret: "RUNWAYML_API_SECRET",
    });
  }

  const { data: job, error: jobError } = await supabase
    .from("creative_generation_jobs")
    .select("id,user_id,kind,provider,status,provider_task_id,output_path,output_mime_type,output_size,updated_at")
    .eq("id", jobId)
    .eq("user_id", userId)
    .single();

  if (jobError || !job || job.kind !== "video" || job.provider !== "runway" || !job.provider_task_id) {
    return reply(404, { code: "generation_not_found", message: "Tarefa de vídeo não encontrada." });
  }

  if (job.status === "succeeded" && job.output_path) {
    return reply(200, {
      jobId,
      status: "succeeded",
      outputUrl: await signedOutputUrl(supabase, job.output_path),
      message: "Vídeo já está disponível na sua Biblioteca.",
    });
  }

  const lastUpdate = new Date(job.updated_at).getTime();
  if (Number.isFinite(lastUpdate) && Date.now() - lastUpdate < 5000) {
    return reply(429, { code: "poll_too_soon", message: "Aguarde pelo menos cinco segundos antes de consultar novamente.", status: job.status });
  }

  const response = await fetch("https://api.dev.runwayml.com/v1/tasks/" + encodeURIComponent(job.provider_task_id), {
    method: "GET",
    headers: {
      Authorization: "Bearer " + apiKey,
      "X-Runway-Version": "2024-11-06",
    },
  });

  const task = await response.json().catch(() => ({}));
  if (!response.ok) {
    return reply(502, { code: "provider_status_failed", message: "Não foi possível consultar o andamento no provedor." });
  }

  const taskStatus = String(task?.status || "PENDING").toUpperCase();
  if (taskStatus === "SUCCEEDED") {
    let uploadedOutputPath = "";
    try {
    const rawOutput = Array.isArray(task.output) ? task.output[0] : task.output;
    const providerOutputUrl = typeof rawOutput === "string" ? rawOutput : rawOutput?.url;
    if (!providerOutputUrl || typeof providerOutputUrl !== "string" || !providerOutputUrl.startsWith("https://")) {
      await updateJob(supabase, userId, jobId, { status: "failed", error_message: "O provedor concluiu a tarefa sem retornar um vídeo válido." });
      return reply(502, { code: "invalid_provider_output", message: "O provedor não retornou um vídeo válido." });
    }

    const videoResponse = await fetch(providerOutputUrl);
    if (!videoResponse.ok) throw new Error("Não foi possível baixar o resultado do provedor.");
    const contentLength = Number(videoResponse.headers.get("content-length") || 0);
    if (contentLength > 50 * 1024 * 1024) throw new Error("O vídeo retornado ultrapassa o limite de 50 MB.");
    const bytes = new Uint8Array(await videoResponse.arrayBuffer());
    if (bytes.byteLength > 50 * 1024 * 1024) throw new Error("O vídeo retornado ultrapassa o limite de 50 MB.");

    const responseType = (videoResponse.headers.get("content-type") || "").split(";")[0].toLowerCase();
    const contentType = responseType === "video/webm" ? "video/webm" : "video/mp4";
    const extension = contentType === "video/webm" ? "webm" : "mp4";
    const outputPath = userId + "/generated/" + jobId + "." + extension;
    uploadedOutputPath = outputPath;
    const { error: uploadError } = await supabase.storage.from(BUCKET).upload(outputPath, bytes, {
      contentType,
      cacheControl: "3600",
      upsert: false,
    });
    if (uploadError) throw new Error("O vídeo foi gerado, mas não pôde ser salvo na Biblioteca.");

    const outputUrl = await signedOutputUrl(supabase, outputPath);
    await updateJob(supabase, userId, jobId, {
      status: "succeeded",
      output_path: outputPath,
      output_mime_type: contentType,
      output_size: bytes.byteLength,
      error_message: null,
    });

    return reply(200, {
      jobId,
      status: "succeeded",
      outputUrl,
      message: "Vídeo gerado e salvo na sua Biblioteca.",
    });
    } catch (error) {
      if (uploadedOutputPath) {
        await supabase.storage.from(BUCKET).remove([uploadedOutputPath]).catch(() => undefined);
      }
      const message = cleanMessage((error as Error)?.message, "Não foi possível salvar o vídeo gerado.");
      await updateJob(supabase, userId, jobId, { status: "failed", error_message: message }).catch(() => undefined);
      return reply(502, { code: "video_output_save_failed", message });
    }
  }

  if (taskStatus === "FAILED" || taskStatus === "CANCELED") {
    const failure = cleanMessage(task?.failure || task?.error, "O provedor não concluiu a geração.");
    await updateJob(supabase, userId, jobId, {
      status: taskStatus === "CANCELED" ? "canceled" : "failed",
      error_message: failure,
    });
    return reply(200, { jobId, status: taskStatus.toLowerCase(), message: failure });
  }

  await updateJob(supabase, userId, jobId, { status: "processing", error_message: null });
  return reply(202, {
    jobId,
    status: "processing",
    message: "O vídeo continua em processamento. Consulte novamente em alguns segundos.",
  });
}

const handler = async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply(405, { code: "method_not_allowed", message: "Método não permitido." });

  const authorization = req.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return reply(401, { code: "unauthorized", message: "Entre na sua conta Luminar para continuar." });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const publishableKeys = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}");
  const supabaseKey = publishableKeys.default || Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !supabaseKey) {
    return reply(500, { code: "supabase_not_configured", message: "A conexão com o Supabase não está configurada." });
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  const accessToken = authorization.slice("Bearer ".length).trim();
  const { data: authData, error: authError } = await supabase.auth.getUser(accessToken);
  const userId = authData?.user?.id;
  if (authError || !userId) {
    return reply(401, { code: "invalid_session", message: "Sua sessão expirou. Entre novamente na Luminar." });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return reply(400, { code: "invalid_json", message: "A solicitação está inválida." });
  }

  try {
    if (body.action === "video.poll") {
      if (typeof body.jobId !== "string") return reply(400, { code: "missing_job_id", message: "Identificador da tarefa não informado." });
      return await pollVideo(supabase, userId, body.jobId);
    }

    if (!["image.generate", "video.generate"].includes(body.action) || typeof body.libraryItemId !== "string") {
      return reply(400, { code: "invalid_action", message: "Ação ou criação não informada." });
    }

    const item = await loadLibraryItem(supabase, userId, body.libraryItemId);
    if (body.action === "image.generate") return await generateImage(supabase, userId, item);
    return await startVideo(supabase, userId, item);
  } catch (error) {
    return reply(500, { code: "generation_service_error", message: cleanMessage((error as Error)?.message, "Não foi possível iniciar a geração.") });
  }
};

Deno.serve(handler);
