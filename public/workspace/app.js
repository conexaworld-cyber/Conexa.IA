(() => {
  "use strict";

  const grid = document.querySelector("[data-workspace-grid]");
  const title = document.querySelector("[data-page-title]");
  const navItems = Array.from(document.querySelectorAll("[data-view]"));
  const searchForm = document.querySelector("[data-search-form]");
  const searchInput = searchForm?.querySelector('input[name="q"]');

  const iconUpload = '<span class="upload-icon" aria-hidden="true">＋</span>';
  const metric = (label, value = "—", note = "Aguardando conexão com a fonte oficial") =>
    '<div class="metric-card"><span class="metric-label">' + label + '</span><strong>' + value + '</strong><small>' + note + '</small></div>';

  const overview = `
    <aside class="panel">
      <div class="panel-header"><p class="panel-kicker">Produto em foco</p><span class="panel-index">01 / 03</span></div>
      <div class="panel-body">
        <h2 class="panel-title">Comece encontrando uma oportunidade</h2>
        <p class="panel-copy">Acompanhe produtos com sinais de demanda, concorrência e comissão em um só lugar.</p>
        <div class="form-stack">
          <div class="field"><label>Origem dos produtos</label><input value="Shopee — Programa de Afiliados" disabled></div>
          <div class="field"><label>Dados de mercado</label><input value="Aguardando autorização da API" disabled></div>
          <div class="field"><label>Critérios de análise</label><input value="Demanda · Concorrência · Comissão" disabled></div>
        </div>
        <button class="button-primary button-full" type="button" data-go="garimpar">Ir para Garimpar <span aria-hidden="true">↗</span></button>
      </div>
    </aside>

    <section class="visual-panel" aria-label="Área de visualização do produto">
      <div class="panel-header"><p class="panel-kicker">Prévia do produto</p><span class="panel-index">LUMINAR / 001</span></div>
      <div class="visual-panel-inner">
        <div class="visual-symbol" aria-hidden="true">◇</div>
        <div class="visual-copy">
          <h2>Seu próximo produto começa aqui.</h2>
          <p>Quando a integração estiver ativa, os produtos encontrados aparecerão nesta área para análise e seleção.</p>
        </div>
        <div class="visual-actions"><button class="button-secondary" type="button" data-go="garimpar">Explorar produtos</button></div>
        <img class="visual-preview" alt="Prévia do produto selecionado">
      </div>
    </section>

    <aside class="panel insights-panel">
      <div class="panel-header"><p class="panel-kicker">Desempenho da oportunidade</p><span class="status-inline">Sem dados</span></div>
      <div class="panel-body">
        <div class="metrics-stack">
          ${metric("VENDAS NO PERÍODO")}
          ${metric("COMISSÃO POTENCIAL")}
          ${metric("CONCORRÊNCIA DE AFILIADOS")}
        </div>
        <hr class="section-divider">
        <h3 class="subsection-title">Preço & comissão <span>02</span></h3>
        <div class="detail-row"><span>Preço atual</span><strong>Não disponível</strong></div>
        <div class="detail-row"><span>Percentual de comissão</span><strong>Não disponível</strong></div>
        <div class="detail-row"><span>Estimativa por venda</span><strong>Não calculada</strong></div>
        <hr class="section-divider">
        <h3 class="subsection-title">Publicação & SEO <span>03</span></h3>
        <div class="detail-row"><span>Link de afiliado</span><strong>Aguardando API</strong></div>
        <div class="detail-row"><span>Conteúdo promocional</span><strong>Pronto para criar</strong></div>
        <button class="button-secondary button-full" type="button" data-go="imagem">Criar conteúdo <span aria-hidden="true">↗</span></button>
      </div>
    </aside>`;

  const garimpar = `
    <aside class="panel">
      <div class="panel-header"><p class="panel-kicker">Filtros de busca</p><span class="panel-index">01 / 03</span></div>
      <div class="panel-body">
        <h2 class="panel-title">Encontre produtos com potencial</h2>
        <p class="panel-copy">Defina os critérios para organizar a próxima busca assim que a fonte oficial estiver disponível.</p>
        <form class="form-stack" data-filter-form>
          <div class="field"><label for="category-filter">Categoria</label><select id="category-filter"><option>Todas as categorias</option><option>Casa e decoração</option><option>Beleza</option><option>Eletrônicos</option><option>Moda</option><option>Esportes</option></select></div>
          <div class="field"><label for="price-filter">Faixa de preço</label><select id="price-filter"><option>Qualquer valor</option><option>Até R$ 50</option><option>R$ 50 a R$ 150</option><option>R$ 150 a R$ 300</option><option>Acima de R$ 300</option></select></div>
          <div class="field"><label for="sort-filter">Ordenar por</label><select id="sort-filter"><option>Melhores oportunidades</option><option>Maior demanda</option><option>Menor concorrência</option><option>Maior comissão</option></select></div>
          <button class="button-primary button-full" type="submit">Salvar critérios <span aria-hidden="true">↗</span></button>
          <button class="text-action" type="reset" data-clear-filters>Limpar filtros</button>
          <p class="mini-note" data-filter-feedback aria-live="polite">Os filtros serão aplicados quando os dados oficiais forem conectados.</p>
        </form>
      </div>
    </aside>

    <section class="visual-panel" aria-label="Resultados do garimpo">
      <div class="panel-header"><p class="panel-kicker">Oportunidades encontradas</p><span class="panel-index">02 / 03</span></div>
      <div class="visual-panel-inner">
        <div class="visual-symbol" aria-hidden="true">⌕</div>
        <div class="visual-copy">
          <h2>A vitrine está sendo preparada.</h2>
          <p>Não há produtos carregados. Assim que a Shopee liberar a API, os resultados serão apresentados com origem, período e horário de atualização.</p>
        </div>
        <div class="visual-actions"><span class="connection-status"><span class="status-dot"></span> Integração pendente</span></div>
      </div>
    </section>

    <aside class="panel insights-panel">
      <div class="panel-header"><p class="panel-kicker">Critérios de oportunidade</p><span class="panel-index">03 / 03</span></div>
      <div class="panel-body">
        <h2 class="panel-title">Como a Luminar avalia</h2>
        <p class="panel-copy">A classificação só será calculada quando houver dados verificáveis.</p>
        <div class="empty-list">
          <div class="empty-list-row"><span>Demanda</span><strong>Aguardando fonte</strong></div>
          <div class="empty-list-row"><span>Concorrência</span><strong>Não mensurada</strong></div>
          <div class="empty-list-row"><span>Comissão</span><strong>Não disponível</strong></div>
          <div class="empty-list-row"><span>Confiança dos dados</span><strong>Sem avaliação</strong></div>
        </div>
        <hr class="section-divider">
        <h3 class="subsection-title">Atualização dos dados <span>Fonte oficial</span></h3>
        <div class="detail-row"><span>Última coleta</span><strong>Não iniciada</strong></div>
        <div class="detail-row"><span>Próxima coleta</span><strong>Após autorização</strong></div>
      </div>
    </aside>`;

  const imagem = `
    <aside class="panel">
      <div class="panel-header"><p class="panel-kicker">Origem do conteúdo</p><span class="panel-index">01 / 03</span></div>
      <div class="panel-body">
        <h2 class="panel-title">Escolha o produto</h2>
        <p class="panel-copy">Selecione um produto do Garimpar ou envie uma imagem para preparar a criação.</p>
        <div class="form-stack">
          <button class="button-secondary" type="button" data-go="garimpar">Selecionar no Garimpar ↗</button>
          <div class="field">
            <span class="field-label">Enviar imagem do produto</span>
            <label class="upload-box" for="image-upload">
              ${iconUpload}
              <strong>Adicionar imagem</strong>
              <span>PNG ou JPG · arquivo local</span>
              <input id="image-upload" type="file" accept="image/png,image/jpeg,image/webp" data-image-upload>
            </label>
          </div>
          <p class="mini-note">A imagem original será preservada como referência para manter a fidelidade do produto.</p>
        </div>
      </div>
    </aside>

    <section class="visual-panel" data-image-stage aria-label="Prévia da imagem promocional">
      <div class="panel-header"><p class="panel-kicker">Área de criação</p><span class="panel-index">02 / 03</span></div>
      <div class="visual-panel-inner">
        <div class="visual-symbol" aria-hidden="true">▧</div>
        <div class="visual-copy">
          <h2>Pré-visualize sua peça.</h2>
          <p>Envie uma imagem para visualizá-la aqui. A geração automática será habilitada após a conexão do provedor.</p>
        </div>
        <img class="visual-preview" alt="Prévia da imagem de produto enviada">
        <div class="visual-actions"><label class="button-secondary" for="image-upload">Enviar imagem</label></div>
      </div>
    </section>

    <aside class="panel insights-panel">
      <div class="panel-header"><p class="panel-kicker">Configuração da imagem</p><span class="panel-index">03 / 03</span></div>
      <div class="panel-body">
        <div class="field"><label for="image-style">Estilo</label><select id="image-style"><option>Fotografia profissional</option><option>Lifestyle</option><option>Produto em ambiente</option><option>Anúncio de loja</option><option>Fundo sofisticado</option></select></div>
        <div class="field" style="margin-top:15px"><label for="image-prompt">Orientação criativa</label><textarea id="image-prompt" placeholder="Descreva o cenário e a composição desejados..."></textarea></div>
        <hr class="section-divider">
        <h3 class="subsection-title">Formato de saída <span>Prévia</span></h3>
        <div class="detail-row"><span>Proporção</span><strong>1:1</strong></div>
        <div class="detail-row"><span>Produto original</span><strong>Preservado</strong></div>
        <button class="button-primary button-full" type="button" data-generate-image disabled title="Salve o prompt na Biblioteca para liberar a geração">Gerar imagem <span aria-hidden="true">↗</span></button>
        <div class="prompt-tools" data-prompt-tools="image">
          <button class="button-secondary button-full" type="button" data-build-prompt>Preparar prompt de imagem</button>
          <div data-prompt-output-wrap hidden>
            <label class="field-label" for="image-prompt-output">Prompt preparado</label>
            <textarea id="image-prompt-output" data-prompt-output readonly rows="7"></textarea>
            <button class="button-secondary button-full" type="button" data-save-prompt>Salvar na biblioteca</button>
            <button class="button-secondary button-full" type="button" data-copy-prompt>Copiar prompt</button>
            <p class="mini-note" data-prompt-feedback aria-live="polite">Prompt preparado localmente.</p>
          </div>
        </div>
        <p class="mini-note">A geração usa OpenAI GPT Image. O serviço de geração precisa ser publicado no Supabase e a chave configurada no servidor. Salve primeiro o prompt na Biblioteca.</p>
      </div>
    </aside>`;

  const video = `
    <aside class="panel">
      <div class="panel-header"><p class="panel-kicker">Origem do conteúdo</p><span class="panel-index">01 / 03</span></div>
      <div class="panel-body">
        <h2 class="panel-title">Prepare o produto</h2>
        <p class="panel-copy">Escolha um item do Garimpar ou envie sua imagem para orientar o vídeo.</p>
        <div class="form-stack">
          <button class="button-secondary" type="button" data-go="garimpar">Selecionar no Garimpar ↗</button>
          <div class="field">
            <span class="field-label">Enviar imagem do produto</span>
            <label class="upload-box" for="video-source-upload">
              ${iconUpload}
              <strong>Adicionar imagem</strong>
              <span>PNG ou JPG · arquivo local</span>
              <input id="video-source-upload" type="file" accept="image/png,image/jpeg,image/webp" data-image-upload>
            </label>
          </div>
          <p class="mini-note">O produto deve permanecer fiel à imagem original durante a criação.</p>
        </div>
      </div>
    </aside>

    <section class="visual-panel" aria-label="Prévia do vídeo">
      <div class="panel-header"><p class="panel-kicker">Prévia do vídeo</p><span class="panel-index">02 / 03</span></div>
      <div class="visual-panel-inner">
        <div class="video-frame">
          <img class="visual-preview" alt="Imagem do produto enviada como referência para vídeo"><video class="generated-video-preview" controls preload="metadata" playsinline></video><div class="video-frame-inner"><span class="video-play" aria-hidden="true">▶</span><strong>Seu vídeo aparecerá aqui</strong><small>Proporção conforme imagem de referência</small></div>
        </div>
        <p class="mini-note">A geração automática ainda depende da conexão do provedor.</p>
        <div class="field video-upload-field">
          <span class="field-label">Anexar vídeo pronto (opcional)</span>
          <label class="upload-box" for="video-file-upload">
            ${iconUpload}
            <strong>Adicionar vídeo MP4 ou WebM</strong>
            <span>Até 50 MB · arquivo salvo na sua Biblioteca</span>
            <input id="video-file-upload" type="file" accept="video/mp4,video/webm" data-video-upload>
          </label>
        </div>
      </div>
    </section>

    <aside class="panel insights-panel">
      <div class="panel-header"><p class="panel-kicker">Configuração do vídeo</p><span class="panel-index">03 / 03</span></div>
      <div class="panel-body">
        <div class="field"><label for="video-style">Estilo</label><select id="video-style"><option>Apresentação do produto</option><option>Unboxing</option><option>Demonstração</option><option>POV</option><option>Vídeo publicitário</option></select></div>
        <div class="field" style="margin-top:14px"><label for="video-script">Roteiro / orientação</label><textarea id="video-script" placeholder="Escreva uma ideia ou deixe o campo para um roteiro sugerido..."></textarea></div>
        <hr class="section-divider">
        <h3 class="subsection-title">Formato de saída <span>Padrão planejado</span></h3>
        <div class="detail-row"><span>Proporção</span><strong>Conforme referência</strong></div>
        <div class="detail-row"><span>Resolução</span><strong>1080p automática</strong></div>
        <div class="detail-row"><span>Duração</span><strong>8 segundos</strong></div>
        <div class="detail-row"><span>Arquivo</span><strong>MP4</strong></div>
        <button class="button-primary button-full" type="button" data-generate-video disabled title="Salve o roteiro e a imagem de referência na Biblioteca para liberar a geração">Gerar vídeo <span aria-hidden="true">↗</span></button>
        <div class="prompt-tools" data-prompt-tools="video">
          <button class="button-secondary button-full" type="button" data-build-prompt>Preparar roteiro de vídeo</button>
          <div data-prompt-output-wrap hidden>
            <label class="field-label" for="video-prompt-output">Roteiro preparado</label>
            <textarea id="video-prompt-output" data-prompt-output readonly rows="8"></textarea>
            <button class="button-secondary button-full" type="button" data-save-prompt>Salvar na biblioteca</button>
            <button class="button-secondary button-full" type="button" data-copy-prompt>Copiar roteiro</button>
            <p class="mini-note" data-prompt-feedback aria-live="polite">Roteiro preparado localmente.</p>
          </div>
        </div>
        <p class="mini-note">A geração usa Runway Dev (Kling 4.5), com processamento assíncrono. Referência e serviço precisam estar configurados no Supabase. Salve primeiro o roteiro e uma imagem de referência.</p>
        <p class="generation-cost-warning">Atenção ao consumo: o preço público atual do Kling 4.5 em 1080p é 24,6 créditos por segundo. Um vídeo de 8 segundos pode consumir cerca de 197 créditos da conta Runway. Consulte os preços antes de gerar.</p>
      </div>
    </aside>`;

  const library = `
    <aside class="panel"><div class="panel-header"><p class="panel-kicker">Sua biblioteca</p><span class="panel-index">01 / 02</span></div><div class="panel-body">
      <h2 class="panel-title">Criações organizadas em um só lugar</h2><p class="panel-copy">Pesquise, organize, renomeie e baixe suas criações e arquivos anexados.</p>
      <div class="empty-list"><div class="empty-list-row"><span>Armazenamento</span><strong>Conta Luminar</strong></div><div class="empty-list-row"><span>Tipos salvos</span><strong>Imagem e vídeo</strong></div><div class="empty-list-row"><span>Arquivos</span><strong>Storage privado</strong></div></div>
      <p class="mini-note" data-library-status>Conectando à sua biblioteca...</p><p class="mini-note">Os arquivos permanecem privados e são acessíveis somente pela sua conta.</p></div></aside>
    <section class="visual-panel library-panel"><div class="panel-header"><p class="panel-kicker">Itens salvos</p><span class="panel-index" data-library-count>0 itens</span></div><div class="panel-body">
      <div class="library-toolbar">
        <label class="library-search-label">Pesquisar criações<input type="search" data-library-search placeholder="Nome, orientação ou prompt..." autocomplete="off"></label>
        <label class="library-filter-label">Tipo<select data-library-filter><option value="all">Todos</option><option value="image">Imagens</option><option value="video">Vídeos</option></select></label>
      </div>
      <div class="library-list" data-library-list aria-live="polite"></div>
    </div></section>
    <aside class="panel insights-panel"><div class="panel-header"><p class="panel-kicker">Como funciona</p><span class="panel-index">02 / 02</span></div><div class="panel-body">
      <h2 class="panel-title">Seu espaço de trabalho</h2><p class="panel-copy">Textos e arquivos associados ficam vinculados à sua conta e podem ser consultados em outros dispositivos.</p>
      <hr class="section-divider"><div class="detail-row"><span>Renomear</span><strong>Organize como preferir</strong></div><div class="detail-row"><span>Baixar mídia</span><strong>Arquivo original</strong></div><div class="detail-row"><span>Excluir</span><strong>Texto e mídia</strong></div>
      <button class="button-secondary button-full" type="button" data-go="imagem">Preparar imagem ↗</button><button class="button-secondary button-full" type="button" data-go="video">Preparar vídeo ↗</button></div></aside>`;
  const screens = {
    overview: { title: "Visão geral", content: overview },
    garimpar: { title: "Garimpar produtos", content: garimpar },
    imagem: { title: "Gerar imagem", content: imagem },
    video: { title: "Gerar vídeo", content: video },
    biblioteca: { title: "Minha biblioteca", content: library }
  };

  function setView(view) {
    const screen = screens[view] || screens.overview;
    grid.querySelectorAll("img[data-object-url], video[data-object-url]").forEach((image) => URL.revokeObjectURL(image.dataset.objectUrl));
    grid.innerHTML = screen.content;
    if (title) title.textContent = screen.title;
    document.title = screen.title + " — Luminar";
    document.body.dataset.view = view;
    navItems.forEach((item) => {
      const active = item.dataset.view === view;
      item.classList.toggle("is-active", active);
      if (active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
    bindScreenActions();
    if (view === "biblioteca") { renderLibrary(readLibrary()); bindLibraryActions(); loadCloudLibrary(); }
  }

  const libraryStorageKey = "luminar:library:v1";
  function readLibrary() {
    try { const data = JSON.parse(localStorage.getItem(libraryStorageKey) || "[]"); return Array.isArray(data) ? data : []; }
    catch (_) { return []; }
  }
  function escapeHTML(value) {
    return String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  let libraryMode = "local";
  let libraryRecordsCache = [];
  function setLibraryStatus(message) {
    const status = grid.querySelector("[data-library-status]");
    if (status) status.textContent = message;
  }
  async function loadCloudLibrary() {
    const client = window.LuminarAuth && window.LuminarAuth.client;
    if (!client) { libraryMode = "local"; setLibraryStatus("Modo local: conexão com a conta indisponível."); return; }
    try {
      const { data: userData, error: userError } = await client.auth.getUser();
      if (userError || !userData.user) throw userError || new Error("Sessão não encontrada.");
      const localRecords = readLibrary();
      if (localRecords.length) {
        const payload = localRecords.map((item) => ({
          user_id: userData.user.id,
          kind: item.kind,
          title: String(item.title || item.style || (item.kind === "image" ? "Criação de imagem" : "Roteiro de vídeo")).slice(0,80),
          style: item.style || "",
          brief: item.brief || "",
          prompt: item.prompt,
          created_at: new Date(item.createdAt || Date.now()).toISOString()
        }));
        const { error: importError } = await client.from("creative_library").insert(payload);
        if (importError) throw importError;
      }
      const { data, error } = await client.from("creative_library")
        .select("id,kind,title,style,brief,prompt,created_at,media_path,media_name,media_mime_type,media_size")
        .order("created_at", { ascending: false }).limit(100);
      if (error) throw error;
      const itemIds = (data || []).map((item) => item.id);
      let jobData = [];
      if (itemIds.length) {
        const { data: jobs, error: jobsError } = await client.from("creative_generation_jobs")
          .select("id,library_item_id,kind,provider,model,status,output_path,output_mime_type,output_size,error_message,created_at")
          .in("library_item_id", itemIds)
          .order("created_at", { ascending: false })
          .limit(200);
        if (jobsError) throw jobsError;
        jobData = jobs || [];
      }
      const jobsWithUrls = await Promise.all(jobData.map(async (job) => {
        let outputUrl = "";
        if (job.output_path) {
          const { data: signedOutput, error: outputError } = await client.storage.from("luminar-creative-assets").createSignedUrl(job.output_path, 3600);
          if (!outputError) outputUrl = signedOutput?.signedUrl || "";
        }
        return {
          id: job.id, libraryItemId: job.library_item_id, kind: job.kind, provider: job.provider,
          model: job.model, status: job.status, outputPath: job.output_path || "",
          outputMimeType: job.output_mime_type || "", outputSize: Number(job.output_size || 0),
          errorMessage: job.error_message || "", createdAt: new Date(job.created_at).getTime(), outputUrl
        };
      }));
      const jobsByItem = {};
      jobsWithUrls.forEach((job) => {
        if (!jobsByItem[job.libraryItemId]) jobsByItem[job.libraryItemId] = [];
        jobsByItem[job.libraryItemId].push(job);
      });
      if (localRecords.length) localStorage.removeItem(libraryStorageKey);
      if (document.body.dataset.view !== "biblioteca") return;
      libraryMode = "cloud";
      const records = await Promise.all((data || []).map(async (item) => {
        let mediaUrl = "";
        if (item.media_path) {
          const { data: signed, error: signedError } = await client.storage.from("luminar-creative-assets").createSignedUrl(item.media_path, 3600);
          if (!signedError) mediaUrl = signed?.signedUrl || "";
        }
        return {
          id: item.id, kind: item.kind, title: item.title || item.style || (item.kind === "image" ? "Criação de imagem" : "Roteiro de vídeo"),
          style: item.style, brief: item.brief, prompt: item.prompt, createdAt: new Date(item.created_at).getTime(),
          mediaPath: item.media_path || "", mediaName: item.media_name || "", mediaMimeType: item.media_mime_type || "",
          mediaSize: Number(item.media_size || 0), mediaUrl,
          generations: jobsByItem[item.id] || []
        };
      }));
      renderLibrary(records);
      setLibraryStatus("Sincronizada com sua conta Luminar. Seus textos e arquivos ficam disponíveis em outros dispositivos.");
      bindLibraryActions();
    } catch (error) {
      if (document.body.dataset.view !== "biblioteca") return;
      libraryMode = "local";
      renderLibrary(readLibrary());
      setLibraryStatus("Não foi possível sincronizar agora. Exibindo os registros locais deste navegador.");
      bindLibraryActions();
    }
  }
  function renderLibrary(records = readLibrary()) {
    const list = grid.querySelector("[data-library-list]");
    const count = grid.querySelector("[data-library-count]");
    if (!list) return;
    libraryRecordsCache = records.slice().sort((a,b) => b.createdAt - a.createdAt);
    const query = String(grid.querySelector("[data-library-search]")?.value || "").trim().toLocaleLowerCase("pt-BR");
    const type = grid.querySelector("[data-library-filter]")?.value || "all";
    const filtered = libraryRecordsCache.filter((r) => {
      if (type !== "all" && r.kind !== type) return false;
      if (!query) return true;
      const searchable = [r.title, r.style, r.brief, r.prompt, r.mediaName].join(" ").toLocaleLowerCase("pt-BR");
      return searchable.includes(query);
    });
    if (count) count.textContent = filtered.length === libraryRecordsCache.length
      ? filtered.length + (filtered.length === 1 ? " item" : " itens")
      : filtered.length + " de " + libraryRecordsCache.length + " itens";
    if (!libraryRecordsCache.length) {
      list.innerHTML = '<div class="library-empty"><span class="visual-symbol">▤</span><h2>Sua biblioteca está vazia.</h2><p>Prepare um prompt e salve aqui para encontrá-lo depois.</p><button class="button-primary" type="button" data-go="imagem">Preparar primeiro conteúdo ↗</button></div>';
      list.querySelector("[data-go]")?.addEventListener("click", () => setView("imagem"));
      return;
    }
    if (!filtered.length) {
      list.innerHTML = '<div class="library-empty library-empty-compact"><h2>Nenhuma criação encontrada.</h2><p>Experimente mudar o termo de pesquisa ou o filtro de tipo.</p><button class="text-action" type="button" data-library-clear>Limpar pesquisa e filtro</button></div>';
      list.querySelector("[data-library-clear]")?.addEventListener("click", () => {
        const search = grid.querySelector("[data-library-search]");
        const filter = grid.querySelector("[data-library-filter]");
        if (search) search.value = "";
        if (filter) filter.value = "all";
        renderLibrary(libraryRecordsCache);
      });
      return;
    }
    list.innerHTML = filtered.map((r) => {
      const title = r.title || r.style || (r.kind === "image" ? "Criação de imagem" : "Roteiro de vídeo");
      const mediaMarkup = r.mediaUrl
        ? (String(r.mediaMimeType).startsWith("video/")
          ? '<video class="library-media" controls preload="metadata" src="' + escapeHTML(r.mediaUrl) + '"></video>'
          : '<img class="library-media" loading="lazy" src="' + escapeHTML(r.mediaUrl) + '" alt="' + escapeHTML(r.mediaName || "Imagem de referência") + '">')
        : (r.mediaPath ? '<p class="library-media-note">Arquivo salvo, mas a prévia está temporariamente indisponível.</p>' : "");
      const mediaInfo = r.mediaName
        ? '<p class="library-media-name">Arquivo: ' + escapeHTML(r.mediaName) + (r.mediaSize ? ' · ' + (r.mediaSize / 1048576).toFixed(1).replace(".", ",") + ' MB' : '') + '</p>'
        : "";
      const downloadButton = r.mediaPath
        ? '<button class="button-secondary" type="button" data-library-download="' + escapeHTML(r.id) + '">Baixar arquivo</button>'
        : "";
      const generationMarkup = (r.generations || []).map((g) => {
        const statusLabels = { queued: "Na fila", processing: "Em processamento", succeeded: "Concluída", failed: "Falhou", canceled: "Cancelada" };
        const generatedMedia = g.outputUrl
          ? (String(g.outputMimeType).startsWith("video/")
            ? '<video class="library-media" controls preload="metadata" src="' + escapeHTML(g.outputUrl) + '"></video>'
            : '<img class="library-media" loading="lazy" src="' + escapeHTML(g.outputUrl) + '" alt="Resultado gerado pela Luminar">')
          : "";
        const generatedDownload = g.outputPath
          ? '<button class="button-secondary" type="button" data-library-generation-download="' + escapeHTML(g.id) + '">Baixar resultado</button>'
          : "";
        return '<div class="library-generation"><div class="library-generation-heading"><strong>Resultado ' + (g.kind === "image" ? "de imagem" : "de vídeo") + '</strong><span>' + escapeHTML(statusLabels[g.status] || g.status) + '</span></div><p class="library-generation-meta">' + escapeHTML(g.provider) + ' · ' + escapeHTML(g.model) + ' · ' + new Date(g.createdAt).toLocaleString("pt-BR") + '</p>' + generatedMedia + (g.errorMessage ? '<p class="library-generation-error">' + escapeHTML(g.errorMessage) + '</p>' : '') + '<div class="library-item-actions">' + generatedDownload + '</div></div>';
      }).join("");
      return '<article class="library-item" data-library-item="' + escapeHTML(r.id) + '">' +
        '<div class="library-item-header"><div><span class="library-type">' + (r.kind === "image" ? "Imagem" : "Vídeo") + '</span><time>' + new Date(r.createdAt).toLocaleString("pt-BR") + '</time></div></div>' +
        '<div class="library-title-editor"><input type="text" maxlength="80" value="' + escapeHTML(title) + '" data-library-title aria-label="Nome da criação"><button class="button-secondary" type="button" data-library-rename="' + escapeHTML(r.id) + '">Salvar nome</button></div>' +
        '<p class="library-brief">' + escapeHTML(r.brief || "Sem orientação adicional.") + '</p>' + mediaMarkup + mediaInfo + generationMarkup +
        '<details><summary>Ver prompt completo</summary><pre>' + escapeHTML(r.prompt) + '</pre></details>' +
        '<div class="library-item-actions"><button class="button-secondary" type="button" data-library-copy="' + escapeHTML(r.id) + '">Copiar texto</button>' + downloadButton + '<button class="text-action" type="button" data-library-delete="' + escapeHTML(r.id) + '">Excluir</button></div></article>';
    }).join("");
  }
  function bindLibraryActions() {
    const searchField = grid.querySelector("[data-library-search]");
    if (searchField && !searchField.dataset.bound) {
      searchField.dataset.bound = "true";
      searchField.addEventListener("input", () => renderLibrary(libraryRecordsCache));
    }
    const typeFilter = grid.querySelector("[data-library-filter]");
    if (typeFilter && !typeFilter.dataset.bound) {
      typeFilter.dataset.bound = "true";
      typeFilter.addEventListener("change", () => renderLibrary(libraryRecordsCache));
    }
    grid.querySelectorAll("[data-library-copy]").forEach((b) => b.addEventListener("click", async () => {
      const r = libraryRecordsCache.find((x) => x.id === b.dataset.libraryCopy);
      if (!r) return;
      try { await navigator.clipboard.writeText(r.prompt); b.textContent = "Copiado"; }
      catch (_) { b.textContent = "Copie pelo campo expandido"; }
    }));
    grid.querySelectorAll("[data-library-rename]").forEach((b) => b.addEventListener("click", async () => {
      const record = libraryRecordsCache.find((x) => x.id === b.dataset.libraryRename);
      const input = b.closest("[data-library-item]")?.querySelector("[data-library-title]");
      const title = String(input?.value || "").trim().slice(0,80);
      if (!record || !title) { if (input) input.focus(); return; }
      b.disabled = true;
      const original = b.textContent;
      b.textContent = "Salvando...";
      try {
        if (libraryMode === "cloud") {
          const client = window.LuminarAuth && window.LuminarAuth.client;
          const { error } = await client.from("creative_library").update({ title }).eq("id", record.id);
          if (error) throw error;
        } else {
          const local = readLibrary().map((x) => x.id === record.id ? { ...x, title } : x);
          localStorage.setItem(libraryStorageKey, JSON.stringify(local));
        }
        record.title = title;
        renderLibrary(libraryRecordsCache);
        bindLibraryActions();
        setLibraryStatus("Nome da criação atualizado.");
      } catch (_) {
        b.disabled = false;
        b.textContent = original;
        window.alert("Não foi possível atualizar o nome. Tente novamente.");
      }
    }));
    grid.querySelectorAll("[data-library-download]").forEach((b) => b.addEventListener("click", async () => {
      const record = libraryRecordsCache.find((x) => x.id === b.dataset.libraryDownload);
      if (!record?.mediaPath) return;
      b.disabled = true;
      const original = b.textContent;
      b.textContent = "Preparando...";
      try {
        const client = window.LuminarAuth && window.LuminarAuth.client;
        if (!client) throw new Error("Sessão indisponível.");
        const { data, error } = await client.storage.from("luminar-creative-assets").download(record.mediaPath);
        if (error || !data) throw error || new Error("Arquivo indisponível.");
        const url = URL.createObjectURL(data);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = record.mediaName || "luminar-arquivo";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        b.textContent = "Download iniciado";
      } catch (_) {
        b.textContent = "Falha no download";
      } finally {
        b.disabled = false;
        window.setTimeout(() => { if (b.isConnected) b.textContent = original; }, 1800);
      }
    }));
    grid.querySelectorAll("[data-library-generation-download]").forEach((b) => b.addEventListener("click", async () => {
      const record = libraryRecordsCache.find((x) => (x.generations || []).some((g) => g.id === b.dataset.libraryGenerationDownload));
      const generation = record?.generations?.find((g) => g.id === b.dataset.libraryGenerationDownload);
      if (!generation?.outputPath) return;
      b.disabled = true;
      const original = b.textContent;
      b.textContent = "Preparando...";
      try {
        const client = window.LuminarAuth && window.LuminarAuth.client;
        if (!client) throw new Error("Sessão indisponível.");
        const { data, error } = await client.storage.from("luminar-creative-assets").download(generation.outputPath);
        if (error || !data) throw error || new Error("Arquivo indisponível.");
        const url = URL.createObjectURL(data);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = generation.kind === "video" ? "luminar-video.mp4" : "luminar-imagem.png";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        b.textContent = "Download iniciado";
      } catch (_) {
        b.textContent = "Falha no download";
      } finally {
        b.disabled = false;
        window.setTimeout(() => { if (b.isConnected) b.textContent = original; }, 1800);
      }
    }));
    grid.querySelectorAll("[data-library-delete]").forEach((b) => b.addEventListener("click", async () => {
      b.disabled = true;
      try {
        if (libraryMode === "cloud") {
          const client = window.LuminarAuth && window.LuminarAuth.client;
          const record = libraryRecordsCache.find((x) => x.id === b.dataset.libraryDelete);
          const pathsToRemove = [
            ...(record?.mediaPath ? [record.mediaPath] : []),
            ...((record?.generations || []).map((generation) => generation.outputPath).filter(Boolean))
          ];
          if (pathsToRemove.length) {
            const { error: removeError } = await client.storage.from("luminar-creative-assets").remove(pathsToRemove);
            if (removeError) throw removeError;
          }
          const { error } = await client.from("creative_library").delete().eq("id", b.dataset.libraryDelete);
          if (error) throw error;
          await loadCloudLibrary();
        } else {
          localStorage.setItem(libraryStorageKey, JSON.stringify(readLibrary().filter((x) => x.id !== b.dataset.libraryDelete)));
          renderLibrary(readLibrary()); bindLibraryActions();
        }
      } catch (_) { b.disabled = false; window.alert("Não foi possível excluir este item. Tente novamente."); }
    }));
  }

  function bindScreenActions() {
    grid.querySelectorAll("[data-go]").forEach((button) => {
      button.addEventListener("click", () => setView(button.dataset.go));
    });

    const filters = grid.querySelector("[data-filter-form]");
    if (filters) {
      const storageKey = "luminar:garimpar:filters:v1";
      const fields = {
        category: filters.querySelector("#category-filter"),
        price: filters.querySelector("#price-filter"),
        sort: filters.querySelector("#sort-filter")
      };
      const feedback = filters.querySelector("[data-filter-feedback]");

      try {
        const saved = JSON.parse(window.localStorage.getItem(storageKey) || "null");
        if (saved && typeof saved === "object") {
          Object.entries(fields).forEach(([key, field]) => {
            if (field && typeof saved[key] === "string" &&
                Array.from(field.options).some((option) => option.textContent === saved[key])) {
              field.value = saved[key];
            }
          });
          if (feedback) feedback.textContent = "Seus últimos critérios salvos neste dispositivo foram restaurados.";
        }
      } catch (_) {
        if (feedback) feedback.textContent = "O armazenamento local está indisponível neste navegador.";
      }

      filters.addEventListener("submit", (event) => {
        event.preventDefault();
        const values = Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, field ? field.value : ""]));
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(values));
          if (feedback) feedback.textContent = "Critérios salvos neste dispositivo. A busca por produtos será ativada quando a API oficial estiver conectada.";
        } catch (_) {
          if (feedback) feedback.textContent = "Não foi possível salvar neste navegador. Seus critérios continuam selecionados nesta tela.";
        }
      });
      filters.addEventListener("reset", () => {
        try { window.localStorage.removeItem(storageKey); } catch (_) {}
        if (feedback) feedback.textContent = "Filtros limpos e critérios salvos removidos deste dispositivo.";
      });
    }

    grid.querySelectorAll("[data-image-upload]").forEach((input) => {
      input.addEventListener("change", () => {
        const file = input.files && input.files[0];
        if (!file) return;
        if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
          input.value = "";
          window.alert("Envie uma imagem PNG, JPG ou WebP.");
          return;
        }
        if (file.size > 15 * 1024 * 1024) {
          input.value = "";
          window.alert("A imagem deve ter até 15 MB para envio.");
          return;
        }
        const uploadLabel = input.closest("label");
        const uploadTitle = uploadLabel?.querySelector("strong");
        if (uploadTitle) uploadTitle.textContent = file.name;
        const videoInput = grid.querySelector("[data-video-upload]");
        if (videoInput?.files?.length) videoInput.value = "";
        const videoPreview = grid.querySelector(".generated-video-preview");
        if (videoPreview?.dataset.objectUrl) URL.revokeObjectURL(videoPreview.dataset.objectUrl);
        if (videoPreview) { videoPreview.removeAttribute("src"); delete videoPreview.dataset.objectUrl; }
        grid.querySelector(".video-frame")?.classList.remove("has-video-preview");
        const stage = grid.querySelector(".visual-panel");
        const preview = stage?.querySelector(".visual-preview");
        if (!stage || !preview) return;
        if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
        const objectUrl = URL.createObjectURL(file);
        preview.src = objectUrl;
        preview.dataset.objectUrl = objectUrl;
        stage.classList.add("has-preview");
      });
    });

    grid.querySelectorAll("[data-video-upload]").forEach((input) => {
      input.addEventListener("change", () => {
        const file = input.files && input.files[0];
        if (!file) return;
        if (!["video/mp4", "video/webm"].includes(file.type)) {
          input.value = "";
          window.alert("Envie um vídeo MP4 ou WebM.");
          return;
        }
        if (file.size > 50 * 1024 * 1024) {
          input.value = "";
          window.alert("O vídeo deve ter até 50 MB.");
          return;
        }
        const imageInput = grid.querySelector("[data-image-upload]");
        if (imageInput?.files?.length) imageInput.value = "";
        const imagePreview = grid.querySelector(".visual-preview");
        if (imagePreview?.dataset.objectUrl) URL.revokeObjectURL(imagePreview.dataset.objectUrl);
        if (imagePreview) { imagePreview.removeAttribute("src"); delete imagePreview.dataset.objectUrl; }
        grid.querySelector(".visual-panel")?.classList.remove("has-preview");
        const frame = grid.querySelector(".video-frame");
        const preview = frame?.querySelector(".generated-video-preview");
        if (!frame || !preview) return;
        if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
        const objectUrl = URL.createObjectURL(file);
        preview.src = objectUrl;
        preview.dataset.objectUrl = objectUrl;
        frame.classList.add("has-video-preview");
        const uploadTitle = input.closest("label")?.querySelector("strong");
        if (uploadTitle) uploadTitle.textContent = file.name;
      });
    });

    const promptTools = grid.querySelector("[data-prompt-tools]");
    if (promptTools) {
      const kind = promptTools.dataset.promptTools;
      const styleField = grid.querySelector(kind === "image" ? "#image-style" : "#video-style");
      const briefField = grid.querySelector(kind === "image" ? "#image-prompt" : "#video-script");
      const outputWrap = promptTools.querySelector("[data-prompt-output-wrap]");
      const output = promptTools.querySelector("[data-prompt-output]");
      const feedback = promptTools.querySelector("[data-prompt-feedback]");
      const storageKey = "luminar:creative:" + kind + ":v1";

      try {
        const saved = JSON.parse(window.localStorage.getItem(storageKey) || "null");
        if (saved && typeof saved === "object") {
          if (styleField && typeof saved.style === "string" &&
              Array.from(styleField.options).some((option) => option.textContent === saved.style)) styleField.value = saved.style;
          if (briefField && typeof saved.brief === "string") briefField.value = saved.brief;
        }
      } catch (_) {}

      const makePrompt = () => {
        const style = styleField?.selectedOptions?.[0]?.textContent || "Padrão";
        const brief = String(briefField?.value || "").trim();
        const file = grid.querySelector("[data-image-upload]")?.files?.[0];
        const source = file ? "Use a imagem de referência enviada (" + file.name + ")." : "A imagem do produto será fornecida como referência pelo usuário.";
        const lines = kind === "image" ? [
          "Crie uma peça promocional de produto para e-commerce e afiliados.",
          "Estilo visual: " + style + ".",
          source,
          "Preserve fielmente o produto original: formato, proporções, materiais, cores, detalhes, marca e logotipo. Não invente características, acessórios, textos, selos ou certificações.",
          "Composição limpa, iluminação profissional, produto como protagonista, acabamento comercial de alta qualidade.",
          "Formato quadrado 1:1. Não inclua preço, desconto ou alegações não fornecidas.",
          brief ? "Orientação criativa adicional: " + brief : "Use uma composição elegante e objetiva, adequada para divulgação em redes sociais."
        ] : [
          "Prepare um vídeo vertical curto para divulgação de produto em e-commerce e afiliados.",
          "Estilo: " + style + ".",
          source,
          "Mantenha a proporção da imagem de referência. Duração planejada de 8 segundos, resolução automática de até 1080p e saída MP4 (sujeito à disponibilidade do provedor).",
          "Mantenha a identidade visual e as características reais do produto durante todas as cenas. Não altere marca, formato, cor ou proporções; não invente funcionalidades nem resultados.",
          brief ? "Ideia ou roteiro do usuário: " + brief : "Estruture uma sequência objetiva: apresentação visual do produto, destaque de detalhes visíveis e encerramento com chamada para conhecer o produto, sem inventar benefícios."
        ];
        return lines.join("\\n\\n");
      };

      promptTools.querySelector("[data-build-prompt]")?.addEventListener("click", () => {
        if (!output || !outputWrap) return;
        output.value = makePrompt();
        outputWrap.hidden = false;
        if (feedback) feedback.textContent = "Prompt preparado localmente. Revise antes de usar em um provedor de geração.";
        try {
          window.localStorage.setItem(storageKey, JSON.stringify({
            style: styleField?.selectedOptions?.[0]?.textContent || "",
            brief: String(briefField?.value || "")
          }));
        } catch (_) {}
      });

      promptTools.querySelector("[data-save-prompt]")?.addEventListener("click", async (event) => {
        if (!output?.value) return;
        const button = event.currentTarget;
        if (button.disabled) return;
        button.disabled = true;
        const originalLabel = button.textContent;
        button.textContent = "Salvando...";
        const record = { id: "cr-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2,8), kind, title: kind === "image" ? "Criação de imagem" : "Roteiro de vídeo", style: styleField?.selectedOptions?.[0]?.textContent || "", brief: String(briefField?.value || "").trim(), prompt: output.value, createdAt: Date.now() };
        const videoFile = kind === "video" ? (grid.querySelector("[data-video-upload]")?.files?.[0] || null) : null;
        const imageFile = grid.querySelector("[data-image-upload]")?.files?.[0] || null;
        const file = videoFile || imageFile;
        let uploadedPath = "";
        try {
          const isImage = Boolean(file && /^image\/(png|jpeg|webp)$/.test(file.type));
          const isVideo = Boolean(file && ["video/mp4", "video/webm"].includes(file.type));
          if (file && !isImage && !isVideo) throw new Error("Tipo de mídia não permitido.");
          if (isImage && file.size > 15 * 1024 * 1024) throw new Error("Imagem acima de 15 MB.");
          if (isVideo && file.size > 50 * 1024 * 1024) throw new Error("Vídeo acima de 50 MB.");
          const client = window.LuminarAuth && window.LuminarAuth.client;
          if (!client) throw new Error("Conexão com a conta indisponível.");
          const { data: userData, error: userError } = await client.auth.getUser();
          if (userError || !userData.user) throw userError || new Error("Sessão não encontrada.");
          let media = {};
          if (file) {
            const extension = ({ "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "video/mp4": "mp4", "video/webm": "webm" })[file.type];
            const randomName = window.crypto?.randomUUID ? window.crypto.randomUUID() : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2,10);
            uploadedPath = userData.user.id + "/" + randomName + "." + extension;
            const { error: uploadError } = await client.storage.from("luminar-creative-assets").upload(uploadedPath, file, {
              cacheControl: "3600",
              contentType: file.type,
              upsert: false
            });
            if (uploadError) throw uploadError;
            media = { media_path: uploadedPath, media_name: String(file.name || "referencia").slice(0,160), media_mime_type: file.type, media_size: file.size };
          }
          const { data: savedItem, error: insertError } = await client.from("creative_library").insert({
            user_id: userData.user.id,
            kind: record.kind,
            title: record.title,
            style: record.style,
            brief: record.brief,
            prompt: record.prompt,
            ...media
          }).select("id").single();
          if (insertError || !savedItem) throw insertError || new Error("Não foi possível confirmar o salvamento.");
          const generationButton = grid.querySelector(kind === "image" ? "[data-generate-image]" : "[data-generate-video]");
          if (generationButton) {
            generationButton.dataset.libraryItemId = savedItem.id;
            generationButton.disabled = false;
            generationButton.title = "Geração pela API externa, conforme configuração do servidor";
          }
          if (feedback) feedback.textContent = file
            ? (isVideo ? "Roteiro e vídeo anexado salvos na sua Biblioteca." : "Prompt e imagem de referência salvos na sua Biblioteca.")
            : "Prompt salvo na sua conta Luminar. Você poderá acessar em outros dispositivos.";
        } catch (error) {
          if (uploadedPath) {
            const client = window.LuminarAuth && window.LuminarAuth.client;
            try { await client.storage.from("luminar-creative-assets").remove([uploadedPath]); } catch (_) {}
          }
          if (!file) {
            try {
              const records = readLibrary();
              records.unshift(record);
              localStorage.setItem(libraryStorageKey, JSON.stringify(records.slice(0,100)));
              if (feedback) feedback.textContent = "Serviço indisponível: salvo apenas neste navegador. O item poderá ser sincronizado depois.";
            } catch (_) {
              if (feedback) feedback.textContent = "Não foi possível salvar: armazenamento local cheio ou indisponível.";
            }
          } else if (feedback) {
            feedback.textContent = "Não foi possível enviar a imagem e salvar a criação. Confira sua conexão e tente novamente.";
          }
        } finally {
          button.disabled = false;
          button.textContent = originalLabel;
        }
      });
      promptTools.querySelector("[data-copy-prompt]")?.addEventListener("click", async () => {
        if (!output?.value) return;
        try {
          await navigator.clipboard.writeText(output.value);
          if (feedback) feedback.textContent = "Prompt copiado para a área de transferência.";
        } catch (_) {
          output.focus();
          output.select();
          if (feedback) feedback.textContent = "Não foi possível copiar automaticamente. O texto está selecionado para cópia manual.";
        }
      });

      const generationButton = grid.querySelector(kind === "image" ? "[data-generate-image]" : "[data-generate-video]");
      generationButton?.addEventListener("click", async () => {
        const client = window.LuminarAuth && window.LuminarAuth.client;
        const libraryItemId = generationButton.dataset.libraryItemId;
        if (!client || !libraryItemId) {
          if (feedback) feedback.textContent = "Prepare o prompt e salve na Biblioteca antes de gerar.";
          return;
        }
        generationButton.disabled = true;
        const originalLabel = generationButton.dataset.originalLabel || generationButton.textContent.trim();
        generationButton.dataset.originalLabel = originalLabel;
        generationButton.textContent = kind === "video" && generationButton.dataset.jobId ? "Consultando..." : "Enviando...";
        try {
          const action = kind === "image" ? "image.generate" : (generationButton.dataset.jobId ? "video.poll" : "video.generate");
          const requestBody = { action, libraryItemId };
          if (action === "video.poll") requestBody.jobId = generationButton.dataset.jobId;
          const { data, error } = await client.functions.invoke("luminar-generate", { body: requestBody });
          if (error) {
            let detail = "";
            try { detail = (await error.context.clone().json())?.message || ""; } catch (_) {}
            throw new Error(detail || error.message || "Serviço de geração indisponível.");
          }
          if (data?.jobId && kind === "video") generationButton.dataset.jobId = data.jobId;
          if (data?.status === "queued" || data?.status === "processing") {
            generationButton.textContent = "Verificar andamento";
            generationButton.disabled = false;
            if (feedback) feedback.textContent = data.message || "Vídeo em processamento. Consulte novamente em alguns segundos.";
            return;
          }
          if (data?.status === "succeeded") {
            if (data.outputUrl && kind === "image") {
              const stage = grid.querySelector("[data-image-stage]");
              const preview = stage?.querySelector(".visual-preview");
              if (preview) preview.src = data.outputUrl;
              stage?.classList.add("has-preview");
            } else if (data.outputUrl && kind === "video") {
              const frame = grid.querySelector(".video-frame");
              const preview = frame?.querySelector(".generated-video-preview");
              if (preview) preview.src = data.outputUrl;
              frame?.classList.add("has-video-preview");
              delete generationButton.dataset.jobId;
            }
            if (feedback) feedback.textContent = data.message || "Resultado salvo na Biblioteca.";
            generationButton.textContent = kind === "video" ? "Gerar outro vídeo" : originalLabel;
            generationButton.disabled = false;
            return;
          }
          if (data?.status === "failed" || data?.status === "canceled") {
            delete generationButton.dataset.jobId;
            throw new Error(data.message || "A geração não foi concluída.");
          }
          throw new Error(data?.message || "O provedor retornou uma resposta inesperada.");
        } catch (error) {
          if (feedback) feedback.textContent = error.message || "Não foi possível concluir a geração.";
          generationButton.textContent = originalLabel;
          generationButton.disabled = false;
        }
      });
    }
  }

  navItems.forEach((item) => item.addEventListener("click", () => setView(item.dataset.view)));

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = String(searchInput?.value || "").trim();
    setView("garimpar");
    const searchFeedback = grid.querySelector("[data-filter-feedback]");
    if (searchFeedback && query) searchFeedback.textContent = 'Busca preparada para "' + query + '". Nenhum produto foi carregado porque a API ainda está pendente.';
    const categorySelect = grid.querySelector("#category-filter");
    if (categorySelect && query) categorySelect.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      searchInput?.focus();
    }
  });

  setView("overview");
})();