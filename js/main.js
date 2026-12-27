document.addEventListener("DOMContentLoaded", () => {
  const renderIcons = () => {
    if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.7 } });
  };
  renderIcons();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const setMenu = open => {
    if (!toggle || !nav) return;
    nav.classList.toggle("open", open);
    document.documentElement.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    toggle.innerHTML = `<i data-lucide="${open ? "x" : "menu"}" aria-hidden="true"></i>`;
    renderIcons();
  };
  toggle?.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav?.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });
  // Fecha o menu se a tela passar para o tamanho de computador
  window.matchMedia("(min-width: 851px)").addEventListener("change", event => { if (event.matches) setMenu(false); });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    const updateBackToTopVisibility = () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 400);
    };
    window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    updateBackToTopVisibility();
  }

  const packages = window.BORA_PACKAGES || [];
  const list = document.getElementById("all-destinations");
  if (list) list.innerHTML = packages.map(item => `
    <article class="package-card">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="package-card-body"><small>${item.category}</small><h3>${item.name}</h3>
      <p>${item.description}</p><p><strong>${item.price}</strong></p>
      <a class="arrow-link" href="pacote.html?id=${encodeURIComponent(item.id)}">Ver experiência <i data-lucide="arrow-up-right" aria-hidden="true"></i></a></div>
    </article>`).join("");
  renderIcons();

  const detail = document.getElementById("package-detail");
  if (detail) {
    const id = new URLSearchParams(location.search).get("id") || "lencois";
    const item = packages.find(p => p.id === id) || packages[0];
    document.title = `${item.name} | Bora Li Viagens`;
    detail.innerHTML = `
      <section class="detail-hero"><img src="${item.image}" alt="${item.name}"><div class="detail-hero-copy"><div class="section-kicker light">${item.category}</div><h1>${item.name}</h1><span>${item.duration}</span></div></section>
      <section class="section-space container detail-content"><div><div class="section-kicker">SOBRE A EXPERIÊNCIA</div><h2>Descubra novos lugares<br><em>e novas histórias.</em></h2><p>${item.description}</p><h2>O que está previsto</h2><ul>${item.includes.map(x=>`<li>${x}</li>`).join("")}</ul><h2>Roteiro</h2><ul>${item.itinerary.map(x=>`<li>${x}</li>`).join("")}</ul><p><strong>Não incluso:</strong> ${item.notIncludes.join(", ")}</p><p class="placeholder-note">Conteúdo ilustrativo. Todos os detalhes devem ser confirmados pela Bora Li antes da divulgação e contratação.</p></div>
      <aside class="detail-aside"><div class="section-kicker">INVESTIMENTO</div><strong>${item.price}</strong><p>Duração: ${item.duration}</p><p>Consulte a equipe para confirmar datas, disponibilidade, serviços inclusos e condições.</p><a class="button button-dark" href="contratacao.html?pacote=${encodeURIComponent(item.id)}">Tenho interesse <i data-lucide="arrow-up-right" aria-hidden="true"></i></a></aside></section>`;
    renderIcons();
  }
});

/* Carrossel da seção Inspiração */
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".carousel");
  if (!track) return;
  const buttons = [...document.querySelectorAll(".carousel-btn")];
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    buttons[0].disabled = track.scrollLeft <= 4;
    buttons[1].disabled = track.scrollLeft >= max - 4;
  };
  buttons.forEach(button => button.addEventListener("click", () => {
    const step = track.firstElementChild.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({ left: step * Number(button.dataset.dir), behavior: "smooth" });
  }));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
});

/* Zoom dos três passos conforme a rolagem (celular e tablet) */
document.addEventListener("DOMContentLoaded", () => {
  const steps = [...document.querySelectorAll(".steps-grid article")];
  if (!steps.length) return;
  const active = window.matchMedia("(max-width: 850px) and (prefers-reduced-motion: no-preference)");
  let waiting = false;
  const paint = () => {
    waiting = false;
    steps.forEach(step => {
      if (!active.matches) { step.style.transform = step.style.opacity = ""; return; }
      // offsetTop não muda com o scale, então a animação não treme
      const top = step.parentElement.getBoundingClientRect().top + step.offsetTop - step.parentElement.offsetTop;
      const distance = Math.abs(top + step.offsetHeight / 2 - window.innerHeight / 2);
      const near = Math.max(0, 1 - distance / (window.innerHeight * 0.5));
      step.style.transform = `scale(${0.82 + 0.18 * near})`;
      step.style.opacity = 0.35 + 0.65 * near;
    });
  };
  const request = () => { if (!waiting) { waiting = true; requestAnimationFrame(paint); } };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  paint();
});

/* Botão voltar: retorna à página anterior do site; se a pessoa chegou direto, segue o link */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelector(".back-button")?.addEventListener("click", event => {
    const fromSite = location.protocol === "file:" || document.referrer.startsWith(location.origin + "/");
    if (fromSite && history.length > 1) { event.preventDefault(); history.back(); }
  });
});

/* Tamanho do texto (celular e tablet) */
document.addEventListener("DOMContentLoaded", () => {
  const tool = document.createElement("div");
  tool.className = "font-tool";
  tool.setAttribute("role", "group");
  tool.setAttribute("aria-label", "Tamanho do texto");
  tool.innerHTML = `<button type="button" data-step="0.1" aria-label="Aumentar texto">A+</button>
    <output aria-live="polite">100%</output>
    <button type="button" data-step="-0.1" aria-label="Diminuir texto">A−</button>`;
  document.body.appendChild(tool);
  const mobile = window.matchMedia("(max-width: 850px)");
  const limit = value => Math.round(Math.min(1.3, Math.max(1, value)) * 10) / 10;
  let scale = 1;
  try { scale = limit(Number(localStorage.getItem("boraFont")) || 1); } catch {}

  // O site usa tamanhos em px, então cada texto é ampliado a partir do tamanho original
  const apply = () => {
    const items = [...document.body.querySelectorAll("*")].filter(el => !el.closest("svg, script, .font-tool"));
    // desliga as animações durante a medição, senão o tamanho acumula a cada troca
    document.documentElement.classList.add("font-measuring");
    const done = () => { void document.body.offsetHeight; document.documentElement.classList.remove("font-measuring"); };
    items.forEach(el => el.style.removeProperty("font-size"));
    tool.querySelector("output").textContent = `${Math.round(scale * 100)}%`;
    tool.querySelector('[data-step="0.1"]').disabled = scale >= 1.3;
    tool.querySelector('[data-step="-0.1"]').disabled = scale <= 1;
    if (scale === 1 || !mobile.matches) { done(); return; }
    const sizes = items.map(el => parseFloat(getComputedStyle(el).fontSize));
    items.forEach((el, i) => {
      // títulos já são grandes: crescem menos para não quebrar a tela
      const factor = sizes[i] >= 30 ? 1 + (scale - 1) * 0.3 : scale;
      el.style.fontSize = `${sizes[i] * factor}px`;
    });
    done();
  };
  tool.querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
    scale = limit(scale + Number(button.dataset.step));
    try { localStorage.setItem("boraFont", scale); } catch {}
    apply();
  }));
  let width = window.innerWidth, timer;
  window.addEventListener("resize", () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(apply, 150);
  });
  apply();
});

/* Modo escuro */
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const root = document.documentElement;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "theme-toggle";
  header.insertBefore(button, header.querySelector(".menu-toggle"));
  const logo = header.querySelector(".brand img");
  const lightLogo = logo?.getAttribute("src");

  const paint = () => {
    const dark = root.dataset.theme === "dark";
    button.innerHTML = `<i data-lucide="${dark ? "sun" : "moon"}" aria-hidden="true"></i>`;
    button.setAttribute("aria-label", dark ? "Mudar para modo claro" : "Mudar para modo escuro");
    // no escuro usa a logo com letras brancas
    if (logo) logo.src = dark ? lightLogo.replace("logo-borali-header", "logo-borali-footer") : lightLogo;
    window.lucide?.createIcons({ attrs: { "stroke-width": 1.7 } });
  };

  button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const change = () => { root.dataset.theme = next; paint(); };
    try { localStorage.setItem("boraTheme", next); } catch {}
    if (document.startViewTransition) { document.startViewTransition(change); return; }
    root.classList.add("theme-fading");
    change();
    setTimeout(() => root.classList.remove("theme-fading"), 650);
  });
  paint();
});
