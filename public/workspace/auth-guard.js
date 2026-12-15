(() => {
  "use strict";

  const gate = document.getElementById("auth-gate");
  const client = window.LuminarAuth && window.LuminarAuth.client;

  function showGateMessage(message) {
    if (gate) {
      gate.textContent = message;
      gate.hidden = false;
    }
  }

  if (!client) {
    showGateMessage("Não foi possível inicializar a autenticação. Atualize a página ou tente novamente.");
    return;
  }

  client.auth.getUser().then(({ data, error }) => {
    if (error) {
      const message = String(error.message || "").toLowerCase();
      if (message.includes("session missing") || message.includes("not authenticated")) {
        window.location.replace("/login/?next=%2Fworkspace%2F");
        return;
      }
      showGateMessage("Não foi possível validar sua sessão. Verifique sua conexão e atualize a página.");
      return;
    }

    if (!data || !data.user) {
      window.location.replace("/login/?next=%2Fworkspace%2F");
      return;
    }

    const avatar = document.querySelector("[data-sign-out]");
    const displayName = data.user.user_metadata && data.user.user_metadata.full_name
      ? data.user.user_metadata.full_name
      : (data.user.email || "Luminar");
    if (avatar) {
      avatar.textContent = displayName.trim().charAt(0).toUpperCase();
      avatar.title = "Sair da conta " + displayName;
      avatar.setAttribute("aria-label", "Sair da conta " + displayName);
      avatar.addEventListener("click", async () => {
        avatar.disabled = true;
        const result = await client.auth.signOut();
        if (result.error) {
          avatar.disabled = false;
          avatar.title = "Não foi possível sair. Tente novamente.";
          return;
        }
        window.location.replace("/login/");
      });
    }

    document.body.classList.add("auth-ready");
    if (gate) gate.hidden = true;
  }).catch(() => {
    showGateMessage("Não foi possível validar sua sessão. Verifique sua conexão e atualize a página.");
  });

  client.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") {
      window.location.replace("/login/");
    }
  });
})();
