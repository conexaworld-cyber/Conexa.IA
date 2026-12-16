(() => {
  "use strict";

  const client = window.LuminarAuth && window.LuminarAuth.client;
  const elements = {
    symbol: document.getElementById("confirm-symbol"),
    kicker: document.getElementById("confirm-kicker"),
    title: document.getElementById("confirm-title"),
    description: document.getElementById("confirm-description"),
    countdown: document.getElementById("confirm-countdown"),
    number: document.getElementById("countdown-number"),
    progress: document.getElementById("confirm-progress"),
    login: document.getElementById("confirm-login-link"),
    errorActions: document.getElementById("confirm-error-actions")
  };

  function showError(message) {
    elements.symbol.textContent = "!";
    elements.symbol.classList.add("is-error");
    elements.kicker.textContent = "NÃO FOI POSSÍVEL CONFIRMAR";
    elements.title.textContent = "Precisamos de mais uma tentativa.";
    elements.description.textContent = message || "O link pode ter expirado ou já ter sido utilizado. Tente solicitar um novo e-mail de confirmação.";
    elements.countdown.hidden = true;
    elements.progress.hidden = true;
    elements.login.hidden = false;
    elements.errorActions.hidden = false;
  }

  async function start() {
    if (!client) {
      showError("Não foi possível conectar ao serviço de autenticação. Atualize a página ou tente novamente.");
      return;
    }

    const url = new URL(window.location.href);
    const hash = new URLSearchParams(url.hash.replace(/^#/, ""));
    const queryError = url.searchParams.get("error_description") || hash.get("error_description");
    const errorCode = url.searchParams.get("error_code") || hash.get("error_code");
    if (queryError || errorCode) {
      showError(queryError ? decodeURIComponent(queryError.replace(/\+/g, " ")) : "O link de confirmação não é mais válido.");
      return;
    }

    try {
      const { data: sessionData, error: sessionError } = await client.auth.getSession();
      if (sessionError) throw sessionError;
      if (!sessionData || !sessionData.session) {
        showError("Não encontramos a confirmação neste navegador. Abra o link recebido por e-mail novamente ou solicite outro e-mail.");
        return;
      }

      const { data: userData, error: userError } = await client.auth.getUser();
      if (userError) throw userError;
      const user = userData && userData.user;
      if (!user || !user.email_confirmed_at) {
        showError("O Supabase ainda não confirmou este endereço de e-mail. Solicite um novo link e tente novamente.");
        return;
      }

      elements.symbol.textContent = "✓";
      elements.kicker.textContent = "E-MAIL VALIDADO";
      elements.title.innerHTML = 'E-mail confirmado <em>com sucesso!</em>';
      elements.description.textContent = "Sua conta Luminar está pronta. Agora você já pode entrar usando seu e-mail e sua senha.";
      elements.countdown.hidden = false;
      elements.progress.hidden = false;
      elements.login.hidden = false;

      // A confirmação cria uma sessão temporária. Encerramos essa sessão para
      // que o cliente faça login manualmente, como definido no fluxo da Luminar.
      const { error: signOutError } = await client.auth.signOut();
      if (signOutError) throw signOutError;

      let remaining = 5;
      elements.number.textContent = String(remaining);
      const timer = window.setInterval(() => {
        remaining -= 1;
        elements.number.textContent = String(Math.max(remaining, 0));
        if (remaining <= 0) {
          window.clearInterval(timer);
          window.location.replace("/login/?verified=1");
        }
      }, 1000);
    } catch (error) {
      showError("Ocorreu um problema ao validar seu e-mail. Abra o link de confirmação novamente ou solicite um novo.");
    }
  }

  start();
})();
