(() => {
  "use strict";

  const config = window.LUMINAR_SUPABASE_CONFIG;
  const sdk = window.supabase;

  function setFeedback(form, message, kind = "info") {
    const feedback = form && form.querySelector("[data-feedback]");
    if (!feedback) return;
    feedback.textContent = message;
    feedback.dataset.kind = kind;
    feedback.classList.add("is-visible");
  }

  if (!config || !config.url || !config.publishableKey || !sdk || !sdk.createClient) {
    document.querySelectorAll("[data-auth-form]").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        setFeedback(form, "A autenticação ainda não está configurada. Atualize a página ou entre em contato com o suporte.", "error");
      });
    });
    window.LuminarAuth = { client: null };
    return;
  }

  const client = sdk.createClient(config.url, config.publishableKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      flowType: "implicit"
    }
  });

  const currentOrigin = window.location.origin.replace(/\/+$/, "");
  const isLocalHost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const isProductionHost = Boolean(config.productionOrigin) && currentOrigin === config.productionOrigin.replace(/\/+$/, "");
  const redirectOrigin = (isLocalHost || isProductionHost ? currentOrigin : (config.redirectOrigin || currentOrigin)).replace(/\/+$/, "");
  const absoluteRedirect = (path) => redirectOrigin + path;
  window.LuminarAuth = { client };

  function friendlyError(error) {
    const code = error && error.code;
    if (code === "invalid_credentials" || code === "invalid_login_credentials") {
      return "E-mail ou senha incorretos. Confira seus dados e tente novamente.";
    }
    if (code === "email_not_confirmed") {
      return "Confirme seu endereço de e-mail antes de entrar.";
    }
    if (code === "weak_password") {
      return "Escolha uma senha mais forte, com pelo menos 8 caracteres.";
    }
    if (code === "over_email_send_rate_limit" || code === "email_rate_limit_exceeded") {
      return "Muitas solicitações em pouco tempo. Aguarde alguns minutos e tente novamente.";
    }
    if (code === "same_password") {
      return "Escolha uma senha diferente da atual.";
    }
    if (error && error.status >= 500) {
      return "O serviço de autenticação está temporariamente indisponível. Tente novamente em instantes.";
    }
    return "Não foi possível concluir a solicitação. Confira os dados e tente novamente.";
  }

  function setBusy(form, busy, label) {
    const button = form.querySelector('button[type="submit"]');
    if (!button) return;
    if (busy) {
      button.dataset.originalHtml = button.innerHTML;
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      button.textContent = label || "Aguarde...";
    } else {
      button.disabled = false;
      button.removeAttribute("aria-busy");
      if (button.dataset.originalHtml) {
        button.innerHTML = button.dataset.originalHtml;
        delete button.dataset.originalHtml;
      }
    }
  }

  function showPasswordResetForm() {
    const requestForm = document.querySelector('[data-auth-form="recovery"]');
    const resetForm = document.querySelector('[data-auth-form="new-password"]');
    const intro = document.querySelector("[data-recovery-intro]");
    if (requestForm) requestForm.hidden = true;
    if (resetForm) resetForm.hidden = false;
    if (intro) intro.textContent = "Crie uma nova senha para voltar a acessar sua conta Luminar.";
  }

  client.auth.onAuthStateChange((event) => {
    if (event === "PASSWORD_RECOVERY") showPasswordResetForm();
  });

  document.querySelectorAll("[data-auth-form]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const type = form.dataset.authForm;
      const data = new FormData(form);
      const email = String(data.get("email") || "").trim().toLowerCase();
      const password = String(data.get("password") || "");
      setFeedback(form, "", "info");

      try {
        if (type === "login") {
          setBusy(form, true, "Entrando...");
          const result = await client.auth.signInWithPassword({ email, password });
          if (result.error) throw result.error;
          window.location.replace(absoluteRedirect("/workspace/"));
          return;
        }

        if (type === "register") {
          const fullName = String(data.get("name") || "").trim();
          if (fullName.length < 2) {
            setFeedback(form, "Informe seu nome completo.", "error");
            form.querySelector('[name="name"]')?.focus();
            return;
          }
          if (password.length < 8) {
            setFeedback(form, "A senha precisa ter pelo menos 8 caracteres.", "error");
            form.querySelector('[name="password"]')?.focus();
            return;
          }
          if (password !== String(data.get("confirmPassword") || "")) {
            setFeedback(form, "As senhas não são iguais. Confira os dois campos.", "error");
            form.querySelector('[name="confirmPassword"]')?.focus();
            return;
          }

          setBusy(form, true, "Criando conta...");
          const result = await client.auth.signUp({
            email,
            password,
            options: {
              data: { full_name: fullName },
              emailRedirectTo: absoluteRedirect("/confirm-email/")
            }
          });
          if (result.error) throw result.error;

          if (result.data.session) {
            window.location.replace(absoluteRedirect("/workspace/"));
            return;
          }
          form.reset();
          setFeedback(form, "Cadastro iniciado. Enviamos um link de confirmação para o e-mail informado. Confirme seu endereço antes de entrar.", "success");
          return;
        }

        if (type === "recovery") {
          setBusy(form, true, "Enviando...");
          const result = await client.auth.resetPasswordForEmail(email, {
            redirectTo: absoluteRedirect("/recuperar-senha/?mode=reset")
          });
          if (result.error) throw result.error;
          form.reset();
          setFeedback(form, "Se houver uma conta associada a esse endereço, enviaremos as instruções para redefinir sua senha.", "success");
          return;
        }

        if (type === "new-password") {
          if (password.length < 8) {
            setFeedback(form, "A nova senha precisa ter pelo menos 8 caracteres.", "error");
            form.querySelector('[name="password"]')?.focus();
            return;
          }
          if (password !== String(data.get("confirmPassword") || "")) {
            setFeedback(form, "As senhas não são iguais. Confira os dois campos.", "error");
            form.querySelector('[name="confirmPassword"]')?.focus();
            return;
          }

          setBusy(form, true, "Atualizando senha...");
          const result = await client.auth.updateUser({ password });
          if (result.error) throw result.error;
          await client.auth.signOut();
          window.location.replace(absoluteRedirect("/login/?password=updated"));
          return;
        }
      } catch (error) {
        setFeedback(form, friendlyError(error), "error");
      } finally {
        setBusy(form, false);
      }
    });
  });

  const currentUrl = new URL(window.location.href);
  if (currentUrl.searchParams.get("mode") === "reset") {
    client.auth.getSession().then(({ data }) => {
      if (data && data.session) showPasswordResetForm();
    });
  }

  if (["login", "register"].includes(document.querySelector("[data-auth-form]")?.dataset.authForm)) {
    const passwordWasUpdated = currentUrl.searchParams.get("password") === "updated";
    const emailWasVerified = currentUrl.searchParams.get("verified") === "1";
    const loginForm = document.querySelector('[data-auth-form="login"]');
    if (loginForm && passwordWasUpdated) {
      setFeedback(loginForm, "Sua senha foi atualizada. Entre com a nova senha.", "success");
    } else if (loginForm && emailWasVerified) {
      setFeedback(loginForm, "E-mail confirmado com sucesso! Agora entre com seu e-mail e senha.", "success");
    }
    client.auth.getUser().then(({ data }) => {
      if (data && data.user && !passwordWasUpdated && !emailWasVerified) {
        window.location.replace(absoluteRedirect("/workspace/"));
      }
    });
  }
})();
