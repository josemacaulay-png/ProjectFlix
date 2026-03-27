document.addEventListener("DOMContentLoaded", () => {
  // Perfis: seleção via clique/teclado
  const buttons = Array.from(document.querySelectorAll(".profile-button"));
  if (buttons.length) {
    buttons.forEach((b) => b.setAttribute("aria-pressed", "false"));

    function selectButton(target) {
      buttons.forEach((b) => {
        const selected = b === target;
        b.classList.toggle("selected", selected);
        b.setAttribute("aria-pressed", selected ? "true" : "false");
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => selectButton(btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectButton(btn);
        }
      });
    });
  }

  // Salvar perfil ativo em localStorage quando o usuário clicar em um link de perfil
  const profileLinks = Array.from(document.querySelectorAll(".profile-link"));
  if (profileLinks.length) {
    profileLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        try {
          // pegar nome e imagem dentro do próprio link
          const nameEl = link.querySelector(".profile-name");
          const imgEl = link.querySelector("img");
          const nome = nameEl ? nameEl.textContent.trim() : "";
          // usar src absoluto/relativo conforme estiver no DOM
          const imagem = imgEl ? imgEl.getAttribute("src") : "";

          if (nome) localStorage.setItem("perfilAtivoNome", nome);
          if (imagem) localStorage.setItem("perfilAtivoImagem", imagem);
        } catch (err) {
          // falha silenciosa
        }
        // deixar o comportamento padrão de navegação ocorrer
      });
    });
  }

  // Tema: alternância dark/light com persistência
  const THEME_KEY = "theme"; // 'light' ou 'dark'
  const toggle = document.getElementById("theme-toggle");
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(theme) {
    if (theme === "light") {
      document.body.setAttribute("data-theme", "light");
      if (toggle) toggle.setAttribute("aria-pressed", "true");
    } else {
      document.body.removeAttribute("data-theme");
      if (toggle) toggle.setAttribute("aria-pressed", "false");
    }
  }

  function updateToggleUI(theme) {
    if (!toggle) return;
    if (theme === "light") {
      toggle.textContent = "☀️";
      toggle.setAttribute("aria-label", "Ativar modo escuro");
      toggle.title = "Ativar modo escuro";
    } else {
      toggle.textContent = "🌙";
      toggle.setAttribute("aria-label", "Ativar modo claro");
      toggle.title = "Ativar modo claro";
    }
  }

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  // Inicialização: prefer localStorage, senão sistema
  const stored = getStoredTheme();
  if (stored === "light" || stored === "dark") {
    const themeToApply = stored === "light" ? "light" : "dark";
    applyTheme(themeToApply);
    updateToggleUI(themeToApply);
  } else if (prefersDark && prefersDark.matches) {
    applyTheme("dark");
    updateToggleUI("dark");
  } else {
    applyTheme("light");
    updateToggleUI("light");
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      const isLight = document.body.getAttribute("data-theme") === "light";
      const newTheme = isLight ? "dark" : "light";
      applyTheme(newTheme === "light" ? "light" : "dark");
      updateToggleUI(newTheme === "light" ? "light" : "dark");
      storeTheme(newTheme === "light" ? "light" : "dark");
    });
  }

  // Se o usuário não escolheu, acompanhar mudanças do sistema
  if (prefersDark && typeof prefersDark.addEventListener === "function") {
    prefersDark.addEventListener("change", (e) => {
      const storedNow = getStoredTheme();
      if (storedNow === null) {
        applyTheme(e.matches ? "dark" : "light");
      }
    });
  }
});
