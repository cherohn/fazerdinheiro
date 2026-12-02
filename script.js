/* CONFIGURAÇÃO: edite marca, contatos, redes e links nesta área. O WhatsApp deve ter país + DDD, só números. */
    const SITE = {
      brand: "Órbita Web",
      whatsapp: "5511999999999", // Exemplo: 55 + DDD + número, sem +, espaços ou traços.
      email: "oi@orbitaweb.com.br",
      instagram: "https://instagram.com/",
      linkedin: "https://linkedin.com/",
      behance: "https://behance.net/",
      pdf: "catalogo.pdf" // Troque pelo caminho do seu PDF ou mantenha o placeholder.
    };

    // Insere dados de contato a partir da configuração para evitar editar links em vários lugares.
    document.querySelectorAll("[data-brand]").forEach(el => el.textContent = SITE.brand);
    document.querySelectorAll("[data-email]").forEach(el => el.textContent = SITE.email);
    document.querySelectorAll("[data-email-link]").forEach(el => el.href = `mailto:${SITE.email}`);
    document.querySelectorAll("[data-whatsapp-link]").forEach(el => el.href = `https://wa.me/${SITE.whatsapp}`);
    document.querySelector("[data-instagram]").href = SITE.instagram;
    document.querySelector("[data-linkedin]").href = SITE.linkedin;
    document.querySelector("[data-behance]").href = SITE.behance;
    document.querySelector(".download").href = SITE.pdf;
    document.title = `${SITE.brand} — Ideias que ganham espaço na internet`;
    document.getElementById("year").textContent = new Date().getFullYear();

    // Tema persistente com suporte à preferência de tema do sistema.
    const root = document.documentElement;
    const themeButton = document.querySelector(".theme-toggle");
    const savedTheme = localStorage.getItem("orbita-theme");
    if (savedTheme) root.dataset.theme = savedTheme;
    else if (matchMedia("(prefers-color-scheme: dark)").matches) root.dataset.theme = "dark";
    function updateThemeButton(){
      const dark = root.dataset.theme === "dark";
      themeButton.setAttribute("aria-label", dark ? "Ativar tema claro" : "Ativar tema escuro");
      themeButton.innerHTML = dark ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/></svg>';
    }
    updateThemeButton();
    themeButton.addEventListener("click", () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; localStorage.setItem("orbita-theme", root.dataset.theme); updateThemeButton(); });

    // Menu compacto: fecha após a seleção de uma seção.
    const menuButton = document.querySelector(".menu-toggle"), navLinks = document.getElementById("nav-links");
    menuButton.addEventListener("click", () => { const open = menuButton.getAttribute("aria-expanded") !== "true"; menuButton.setAttribute("aria-expanded", String(open)); menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); navLinks.classList.toggle("open", open); });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { navLinks.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); menuButton.setAttribute("aria-label", "Abrir menu"); }));

    // FAQ em acordeão, permitindo uma resposta aberta por vez.
    document.querySelectorAll(".faq-question").forEach(button => button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-question").forEach(other => other.setAttribute("aria-expanded", "false"));
      button.setAttribute("aria-expanded", String(!expanded));
    }));

    // Checklist gera um resumo e monta a mensagem de WhatsApp sem valores.
    const moduleInputs = [...document.querySelectorAll(".js-module-input")], summary = document.getElementById("summary-list"), builderLink = document.getElementById("builder-whatsapp");
    function updateBuilder(){
      const selected = moduleInputs.filter(input => input.checked).map(input => input.value);
      summary.replaceChildren();
      if (!selected.length) { const empty = document.createElement("span"); empty.className = "empty-summary"; empty.textContent = "Nenhum módulo selecionado ainda."; summary.append(empty); }
      selected.forEach(value => { const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = value; summary.append(tag); });
      const detail = selected.length ? selected.map(value => `• ${value}`).join("\n") : "Ainda estou definindo os módulos do meu projeto.";
      const message = `Olá! Quero conversar sobre um projeto com a ${SITE.brand}.\n\nO que tenho em mente:\n${detail}\n\nPodemos conversar?`;
      builderLink.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
    }
    moduleInputs.forEach(input => input.addEventListener("change", updateBuilder)); updateBuilder();

    // Cartões de serviço preenchem a seleção do formulário ao clicar em orçamento.
    document.querySelectorAll(".js-service-link").forEach(link => link.addEventListener("click", () => { const select = document.getElementById("service"); const option = [...select.options].find(item => item.text === link.dataset.service); if(option) select.value = option.value || option.text; }));

    // O formulário prepara o texto e deixa o envio acontecer no WhatsApp do visitante.
    document.querySelector(".js-contact-form").addEventListener("submit", event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const message = `Olá! Meu nome é ${form.get("name")} e gostaria de solicitar um orçamento.\n\nE-mail: ${form.get("email")}\nServiço: ${form.get("service")}\n\nSobre o projeto:\n${form.get("message")}`;
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    });

    // Respeita redução de movimento e só ativa o fade quando o navegador oferece IntersectionObserver.
    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add("visible"); observer.unobserve(entry.target); } }), {threshold: .12});
      revealItems.forEach(item => observer.observe(item));
    } else revealItems.forEach(item => item.classList.add("visible"));
