(() => {
  "use strict";

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const menuButton = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");
  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
      mobileMenu.hidden = isOpen;
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = button.parentElement.querySelector("input");
      if (!input) return;
      const reveal = input.type === "password";
      input.type = reveal ? "text" : "password";
      button.textContent = reveal ? "Ocultar" : "Mostrar";
      button.setAttribute("aria-label", reveal ? "Ocultar senha" : "Mostrar senha");
    });
  });

  function showFeedback(form, message, kind) {
    const feedback = form.querySelector("[data-feedback]");
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.add("is-visible");
    feedback.dataset.kind = kind || "info";
  }

  document.querySelectorAll("[data-auth-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const type = form.dataset.authForm;
      const data = new FormData(form);
      const email = String(data.get("email") || "").trim();

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFeedback(form, "Informe um endereço de e-mail válido.", "error");
        form.querySelector('[name="email"]')?.focus();
        return;
      }

      if (type === "login") {
        const password = String(data.get("password") || "");
        if (!password) {
          showFeedback(form, "Informe sua senha para continuar.", "error");
          form.querySelector('[name="password"]')?.focus();
          return;
        }
      }

      if (type === "register") {
        const name = String(data.get("name") || "").trim();
        const password = String(data.get("password") || "");
        const confirmPassword = String(data.get("confirmPassword") || "");
        const acceptedTerms = form.querySelector('[name="terms"]')?.checked;
        if (name.length < 2) {
          showFeedback(form, "Informe seu nome completo.", "error");
          form.querySelector('[name="name"]')?.focus();
          return;
        }
        if (password.length < 8) {
          showFeedback(form, "A senha precisa ter pelo menos 8 caracteres.", "error");
          form.querySelector('[name="password"]')?.focus();
          return;
        }
        if (password !== confirmPassword) {
          showFeedback(form, "As senhas não são iguais. Confira os dois campos.", "error");
          form.querySelector('[name="confirmPassword"]')?.focus();
          return;
        }
        if (!acceptedTerms) {
          showFeedback(form, "Confirme que leu e concorda com os termos para continuar.", "error");
          return;
        }
      }

      const messages = {
        login: "A interface de login está pronta para validação. A autenticação real ainda será conectada; nenhuma sessão foi criada.",
        register: "O formulário foi validado. O cadastro real ainda será conectado ao serviço de autenticação; nenhuma conta foi criada.",
        recovery: "O e-mail foi validado na interface. O envio de recuperação será habilitado quando a autenticação estiver integrada."
      };
      showFeedback(form, messages[type] || "A autenticação ainda não está conectada.", "info");
    });
  });
})();
