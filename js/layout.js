/*
 * Portal Educativo Historia
 * Shell común: header, footer, breadcrumbs, tarjetas, buscador, glosario
 * y navegación entre páginas.
 *
 * Cada página declara su contexto en <body>:
 *   data-root="." | ".."
 *   data-topic="historia"
 *   data-page="mao"
 */

(function () {
  "use strict";

  var SITE = window.SITE;
  if (!SITE) return;

  var body = document.body;
  var root = body.getAttribute("data-root") || ".";
  var topicId = body.getAttribute("data-topic") || "";
  var pageId = body.getAttribute("data-page") || "";

  var topic = SITE.topics.filter(function (t) { return t.id === topicId; })[0] || null;
  var page = topic
    ? topic.pages.filter(function (p) { return p.id === pageId; })[0] || null
    : null;

  function url(path) {
    return root === "." ? path : root + "/" + path;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function findPage(id) {
    for (var i = 0; i < SITE.topics.length; i += 1) {
      var t = SITE.topics[i];
      for (var j = 0; j < t.pages.length; j += 1) {
        if (t.pages[j].id === id) return { topic: t, page: t.pages[j] };
      }
    }
    return null;
  }

  var ICONS = {
    book:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5V5.5Z"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    arrowUp:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  };

  /* ------------------------------------------------------------------ */
  /* Header                                                              */
  /* ------------------------------------------------------------------ */

  function navItem(id, label, href) {
    var active =
      (id === "inicio" && pageId === "inicio") ||
      (id === "historia" && topicId === "historia") ||
      (id === "glosario" && pageId === "glosario") ||
      (id === "buscar" && pageId === "buscar");

    return (
      '<li><a href="' +
      href +
      '" data-nav="' +
      id +
      '"' +
      (active ? ' aria-current="page"' : "") +
      ">" +
      label +
      "</a></li>"
    );
  }

  function renderHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;

    var nav =
      navItem("inicio", "Inicio", url("index.html")) +
      navItem("historia", "Historia", url("historia/index.html")) +
      navItem("glosario", "Glosario", url("glosario.html")) +
      navItem("buscar", "Buscar", url("buscar.html"));

    host.className = "site-header";
    host.innerHTML =
      '<div class="container header-inner">' +
      '<a class="brand" href="' +
      url("index.html") +
      '">' +
      '<span class="brand-mark" aria-hidden="true">' +
      ICONS.book +
      "</span>" +
      '<span class="brand-text">' +
      '<span class="brand-name">Portal Educativo <em>Historia</em></span>' +
      '<span class="brand-tagline">' +
      escapeHtml(SITE.tagline) +
      "</span>" +
      "</span>" +
      "</a>" +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Abrir menú">' +
      '<span class="nav-toggle-bars" aria-hidden="true"><span></span><span></span><span></span></span>' +
      '<span class="nav-toggle-text">Menú</span>' +
      "</button>" +
      '<nav class="primary-nav" id="primary-nav" aria-label="Navegación principal">' +
      "<ul>" +
      nav +
      "</ul>" +
      "</nav>" +
      "</div>";

    var toggle = host.querySelector(".nav-toggle");
    var close = function () {
      host.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
    };

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      host.classList.toggle("nav-open", !open);
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
    });

    host.querySelectorAll(".primary-nav a").forEach(function (link) {
      link.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });

    document.addEventListener("click", function (event) {
      if (!host.contains(event.target)) close();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) close();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Footer                                                              */
  /* ------------------------------------------------------------------ */

  function renderFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;

    var topicLinks = SITE.topics
      .map(function (t) {
        return (
          '<li><a href="' +
          url(t.dir + "index.html") +
          '">' +
          escapeHtml(t.name) +
          "</a></li>"
        );
      })
      .join("");

    var globalLinks = SITE.global
      .filter(function (g) {
        return g.id !== "inicio";
      })
      .map(function (g) {
        return (
          '<li><a href="' +
          url(g.file) +
          '">' +
          escapeHtml(g.title) +
          "</a></li>"
        );
      })
      .join("");

    host.className = "site-footer";
    host.innerHTML =
      '<div class="container footer-grid">' +
      '<div class="footer-brand">' +
      '<a class="footer-logo" href="' +
      url("index.html") +
      '">Portal Educativo <em>Historia</em></a>' +
      "<p>" +
      escapeHtml(SITE.description) +
      "</p>" +
      "</div>" +
      '<div class="footer-col">' +
      "<h2>Temas</h2>" +
      "<ul>" +
      topicLinks +
      '<li><span class="footer-soon">Próximamente: nuevos temas</span></li>' +
      "</ul>" +
      "</div>" +
      '<div class="footer-col">' +
      "<h2>Recursos</h2>" +
      "<ul>" +
      globalLinks +
      "</ul>" +
      "</div>" +
      '<div class="footer-col">' +
      "<h2>Créditos</h2>" +
      "<p>Creado por <strong>" +
      escapeHtml(SITE.author) +
      "</strong><br>" +
      escapeHtml(SITE.authorRole) +
      "</p>" +
      '<p class="footer-updated">Última revisión: ' +
      escapeHtml(SITE.updated) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<div class="container footer-bottom">' +
      "<p>© 2026 " +
      escapeHtml(SITE.name) +
      "</p>" +
      "<p>Contenido educativo · Fuentes citadas en cada página</p>" +
      "</div>";
  }

  /* ------------------------------------------------------------------ */
  /* Breadcrumbs                                                         */
  /* ------------------------------------------------------------------ */

  function renderBreadcrumbs() {
    var host = document.querySelector("[data-breadcrumbs]");
    if (!host) return;

    var items = [{ label: "Inicio", href: url("index.html") }];

    if (topic) {
      if (page) {
        items.push({ label: topic.name, href: url(topic.dir + "index.html") });
        items.push({ label: page.navTitle, current: true });
      } else {
        items.push({ label: topic.name, current: true });
      }
    } else if (pageId === "glosario") {
      items.push({ label: "Glosario", current: true });
    } else if (pageId === "buscar") {
      items.push({ label: "Buscar", current: true });
    } else if (pageId === "acerca") {
      items.push({ label: "Acerca del portal", current: true });
    }

    if (items.length < 2) {
      host.hidden = true;
      return;
    }

    host.innerHTML =
      "<ol>" +
      items
        .map(function (item) {
          if (item.current) {
            return '<li><span aria-current="page">' + escapeHtml(item.label) + "</span></li>";
          }
          return (
            '<li><a href="' +
            item.href +
            '">' +
            escapeHtml(item.label) +
            "</a></li>"
          );
        })
        .join("") +
      "</ol>";
  }

  /* ------------------------------------------------------------------ */
  /* Tarjetas                                                            */
  /* ------------------------------------------------------------------ */

  function renderTopicCards() {
    var host = document.querySelector("[data-topic-cards]");
    if (!host) return;

    host.innerHTML =
      SITE.topics
        .map(function (t) {
          var href = url(t.dir + "index.html");
          return (
            '<article class="topic-card">' +
            '<a class="topic-card-media" href="' +
            href +
            '" tabindex="-1" aria-hidden="true">' +
            '<img src="' +
            url(t.image) +
            '" alt="' +
            escapeHtml(t.imageAlt) +
            '" loading="lazy">' +
            "</a>" +
            '<div class="topic-card-body">' +
            '<span class="badge badge--topic">Tema disponible</span>' +
            '<h3><a href="' +
            href +
            '">' +
            escapeHtml(t.name) +
            "</a></h3>" +
            '<p class="topic-card-subtitle">' +
            escapeHtml(t.title) +
            "</p>" +
            "<p>" +
            escapeHtml(t.description) +
            "</p>" +
            '<span class="card-link">Explorar tema ' +
            ICONS.arrow +
            "</span>" +
            "</div>" +
            "</article>"
          );
        })
        .join("") +
      '<article class="topic-card topic-card--soon">' +
      '<div class="soon-mark" aria-hidden="true">+</div>' +
      "<h3>Próximamente</h3>" +
      "<p>El portal está preparado para sumar nuevos temas. Por ahora, empieza por Historia.</p>" +
      '<span class="badge badge--muted">En preparación</span>' +
      "</article>";
  }

  function renderFeaturedPages() {
    var host = document.querySelector("[data-featured-pages]");
    if (!host || !SITE.topics.length) return;

    var t = SITE.topics[0];
    host.innerHTML = t.pages
      .map(function (p, index) {
        return (
          '<article class="feature-card">' +
          '<span class="feature-number">0' +
          (index + 1) +
          "</span>" +
          '<h3><a href="' +
          url(t.dir + p.file) +
          '">' +
          escapeHtml(p.title) +
          "</a></h3>" +
          "<p>" +
          escapeHtml(p.description) +
          "</p>" +
          '<div class="card-meta"><span>' +
          escapeHtml(p.readingTime) +
          " de lectura</span><span>" +
          escapeHtml(p.level) +
          "</span></div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderPageCards() {
    var host = document.querySelector("[data-page-cards]");
    if (!host || !topic) return;

    host.innerHTML = topic.pages
      .map(function (p, index) {
        var href = url(topic.dir + p.file);
        return (
          '<article class="page-card">' +
          '<a class="page-card-media" href="' +
          href +
          '" tabindex="-1" aria-hidden="true">' +
          '<img src="' +
          url(p.image) +
          '" alt="' +
          escapeHtml(p.imageAlt) +
          '" loading="lazy">' +
          "</a>" +
          '<div class="page-card-body">' +
          '<span class="page-card-index">0' +
          (index + 1) +
          "</span>" +
          '<h3><a href="' +
          href +
          '">' +
          escapeHtml(p.title) +
          "</a></h3>" +
          "<p>" +
          escapeHtml(p.description) +
          "</p>" +
          '<div class="card-meta"><span>' +
          escapeHtml(p.readingTime) +
          '</span><span>' +
          escapeHtml(p.level) +
          "</span></div>" +
          '<a class="card-link" href="' +
          href +
          '">Leer página ' +
          ICONS.arrow +
          "</a>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderTopicStats() {
    if (!topic) return;

    var total = topic.pages.reduce(function (sum, p) {
      return sum + (parseInt(p.readingTime, 10) || 0);
    }, 0);

    document.querySelectorAll("[data-topic-pages]").forEach(function (el) {
      el.textContent = String(topic.pages.length);
    });
    document.querySelectorAll("[data-topic-time]").forEach(function (el) {
      el.textContent = total + " min";
    });
  }

  /* ------------------------------------------------------------------ */
  /* Glosario                                                            */
  /* ------------------------------------------------------------------ */

  function renderGlossary() {
    var host = document.querySelector("[data-glossary-list]");
    if (!host) return;

    var sorted = SITE.glossary.slice().sort(function (a, b) {
      return a.term.localeCompare(b.term, "es");
    });

    var groups = {};
    sorted.forEach(function (term) {
      var letter = term.term.charAt(0).toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(term);
    });

    var nav = document.querySelector("[data-glossary-nav]");
    if (nav) {
      nav.innerHTML = Object.keys(groups)
        .map(function (letter) {
          return '<a href="#letra-' + letter + '">' + letter + "</a>";
        })
        .join("");
    }

    host.innerHTML = Object.keys(groups)
      .map(function (letter) {
        return (
          '<section class="glossary-letter" id="letra-' +
          letter +
          '">' +
          '<h2 class="glossary-letter-title">' +
          letter +
          "</h2>" +
          groups[letter]
            .map(function (term) {
              var found = findPage(term.page);
              var href = found
                ? url(found.topic.dir + found.page.file)
                : url("index.html");
              return (
                '<article class="glossary-item" id="' +
                term.id +
                '">' +
                "<h3>" +
                escapeHtml(term.term) +
                "</h3>" +
                "<p>" +
                escapeHtml(term.definition) +
                "</p>" +
                '<a class="glossary-link" href="' +
                href +
                '">Ver en contexto ' +
                ICONS.arrow +
                "</a>" +
                "</article>"
              );
            })
            .join("") +
          "</section>"
        );
      })
      .join("");

    if (window.location.hash) {
      var anchor = document.getElementById(window.location.hash.slice(1));
      if (anchor) {
        window.setTimeout(function () {
          anchor.scrollIntoView();
        }, 0);
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Tabla de contenidos                                                 */
  /* ------------------------------------------------------------------ */

  function renderToc() {
    var host = document.querySelector("[data-toc]");
    if (!host) return;

    var headings = Array.prototype.slice.call(
      document.querySelectorAll("main h2[id]")
    );

    if (!headings.length) {
      var card = host.closest("[data-toc-card]");
      if (card) card.hidden = true;
      return;
    }

    host.innerHTML =
      "<ul>" +
      headings
        .map(function (h) {
          return '<li><a href="#' + h.id + '">' + escapeHtml(h.textContent) + "</a></li>";
        })
        .join("") +
      "</ul>";
  }

  /* ------------------------------------------------------------------ */
  /* Anterior / siguiente                                                */
  /* ------------------------------------------------------------------ */

  function renderPrevNext() {
    var host = document.querySelector("[data-prev-next]");
    if (!host || !topic || !page) return;

    var index = topic.pages.findIndex(function (p) {
      return p.id === page.id;
    });

    var previous =
      index > 0
        ? {
            label: "Anterior",
            title: topic.pages[index - 1].navTitle,
            href: url(topic.dir + topic.pages[index - 1].file),
          }
        : {
            label: "Volver al tema",
            title: topic.name,
            href: url(topic.dir + "index.html"),
          };

    var next =
      index < topic.pages.length - 1
        ? {
            label: "Siguiente",
            title: topic.pages[index + 1].navTitle,
            href: url(topic.dir + topic.pages[index + 1].file),
          }
        : {
            label: "Fin del tema",
            title: "Volver a " + topic.name,
            href: url(topic.dir + "index.html"),
          };

    host.innerHTML =
      '<a class="page-nav-link page-nav-link--prev" href="' +
      previous.href +
      '"><span class="page-nav-label">' +
      previous.label +
      '</span><span class="page-nav-title">' +
      escapeHtml(previous.title) +
      "</span></a>" +
      '<a class="page-nav-link page-nav-link--next" href="' +
      next.href +
      '"><span class="page-nav-label">' +
      next.label +
      '</span><span class="page-nav-title">' +
      escapeHtml(next.title) +
      "</span></a>";
  }

  /* ------------------------------------------------------------------ */
  /* Buscador                                                            */
  /* ------------------------------------------------------------------ */

  function normalize(value) {
    return String(value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function buildSearchIndex() {
    var items = [];

    SITE.topics.forEach(function (t) {
      items.push({
        type: "Tema",
        title: t.name + ": " + t.title,
        description: t.description,
        url: url(t.dir + "index.html"),
        meta: t.pages.length + " páginas",
        keywords: [t.name, t.title, t.description, t.longDescription].join(" "),
      });

      t.pages.forEach(function (p) {
        items.push({
          type: "Página",
          title: p.title,
          description: p.description,
          url: url(t.dir + p.file),
          meta: t.name + " · " + p.readingTime,
          keywords: [p.title, p.description]
            .concat(p.keywords || [])
            .concat([t.name])
            .join(" "),
        });
      });
    });

    SITE.global.forEach(function (g) {
      if (g.id === "buscar") return;
      items.push({
        type: "Recurso",
        title: g.title,
        description: g.description,
        url: url(g.file),
        meta: "Portal",
        keywords: [g.title, g.description].join(" "),
      });
    });

    SITE.glossary.forEach(function (g) {
      items.push({
        type: "Glosario",
        title: g.term,
        description: g.definition,
        url: url("glosario.html") + "#" + g.id,
        meta: "Historia",
        keywords: [g.term, g.definition].join(" "),
      });
    });

    return items;
  }

  function scoreItem(item, query) {
    var title = normalize(item.title);
    var description = normalize(item.description);
    var keywords = normalize(item.keywords);
    var words = query.split(/\s+/).filter(Boolean);
    var score = 0;

    if (title === query) score += 20;
    if (title.indexOf(query) !== -1) score += 10;
    if (description.indexOf(query) !== -1) score += 5;
    if (keywords.indexOf(query) !== -1) score += 4;

    words.forEach(function (word) {
      if (title.indexOf(word) !== -1) score += 3;
      if (description.indexOf(word) !== -1) score += 2;
      if (keywords.indexOf(word) !== -1) score += 1;
    });

    var all = title + " " + description + " " + keywords;
    if (words.length && words.every(function (word) { return all.indexOf(word) !== -1; })) {
      score += 3;
    }

    return score;
  }

  function typeClass(type) {
    return (
      {
        Tema: "topic",
        Página: "page",
        Glosario: "glossary",
        Recurso: "global",
      }[type] || "global"
    );
  }

  function resultCard(item) {
    return (
      '<article class="result-card">' +
      '<span class="badge badge--' +
      typeClass(item.type) +
      '">' +
      escapeHtml(item.type) +
      "</span>" +
      '<h2><a href="' +
      item.url +
      '">' +
      escapeHtml(item.title) +
      "</a></h2>" +
      "<p>" +
      escapeHtml(item.description) +
      "</p>" +
      '<p class="result-meta">' +
      escapeHtml(item.meta) +
      "</p>" +
      "</article>"
    );
  }

  function initSearch() {
    var host = document.querySelector("[data-search-page]");
    if (!host) return;

    var form = host.querySelector("form");
    var input = host.querySelector("input[type='search']");
    var results = host.querySelector("[data-search-results]");
    var status = host.querySelector("[data-search-status]");
    var index = buildSearchIndex();
    var timer = null;

    if (!form || !input || !results || !status) return;

    var params = new URLSearchParams(window.location.search);
    var initial = params.get("q") || "";
    input.value = initial;

    function render(rawQuery) {
      var query = normalize(rawQuery.trim());

      if (!query) {
        status.textContent =
          "Escribe una palabra o elige una de las sugerencias para empezar.";
        results.innerHTML = index
          .filter(function (item) {
            return item.type === "Página" || item.type === "Tema";
          })
          .map(resultCard)
          .join("");
        return;
      }

      var matches = index
        .map(function (item) {
          return { item: item, score: scoreItem(item, query) };
        })
        .filter(function (entry) {
          return entry.score > 0;
        })
        .sort(function (a, b) {
          return b.score - a.score || a.item.title.localeCompare(b.item.title, "es");
        })
        .slice(0, 30)
        .map(function (entry) {
          return entry.item;
        });

      if (!matches.length) {
        status.textContent = "No encontramos resultados para “" + rawQuery.trim() + "”.";
        results.innerHTML =
          '<div class="search-empty">' +
          "<h2>Prueba con otra palabra</h2>" +
          "<p>Revisa la ortografía o busca un término más general, por ejemplo “Mao”, “Qing” o “guerra civil”.</p>" +
          '<a class="btn btn--primary" href="' +
          url("glosario.html") +
          '">Consultar el glosario</a>' +
          "</div>";
        return;
      }

      status.textContent =
        matches.length +
        (matches.length === 1 ? " resultado" : " resultados") +
        " para “" +
        rawQuery.trim() +
        "”.";

      results.innerHTML = matches.map(resultCard).join("");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      render(input.value);
    });

    input.addEventListener("input", function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        render(input.value);
      }, 120);
    });

    document.querySelectorAll("[data-search-suggestion]").forEach(function (button) {
      button.addEventListener("click", function () {
        input.value = button.getAttribute("data-search-suggestion") || "";
        render(input.value);
        input.focus();
      });
    });

    render(initial);
  }

  /* ------------------------------------------------------------------ */
  /* Términos con explicación emergente                                  */
  /* ------------------------------------------------------------------ */

  function initTermTooltips() {
    if (!SITE.glossary || !SITE.glossary.length) return;

    var byId = {};
    SITE.glossary.forEach(function (term) {
      byId[term.id] = term;
    });

    var scope = document.querySelector("main .prose");
    if (!scope) return;

    Array.prototype.slice
      .call(scope.querySelectorAll('a[href*="glosario.html#"]'))
      .forEach(function (link) {
        var hash = (link.getAttribute("href") || "").split("#")[1];
        if (!hash || !byId[hash]) return;

        var term = document.createElement("span");
        term.className = "term";
        term.setAttribute("data-term", hash);
        term.textContent = link.textContent;
        link.parentNode.replaceChild(term, link);
      });

    var triggers = Array.prototype.slice.call(scope.querySelectorAll("[data-term]"));
    if (!triggers.length) return;

    var tooltip = document.createElement("div");
    tooltip.className = "term-tooltip";
    tooltip.id = "term-tooltip";
    tooltip.setAttribute("role", "tooltip");
    tooltip.setAttribute("aria-hidden", "true");
    tooltip.innerHTML =
      '<span class="term-tooltip-name"></span>' +
      '<span class="term-tooltip-def"></span>';
    document.body.appendChild(tooltip);

    var nameEl = tooltip.querySelector(".term-tooltip-name");
    var defEl = tooltip.querySelector(".term-tooltip-def");
    var active = null;
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    function position(trigger) {
      var rect = trigger.getBoundingClientRect();
      var tipRect = tooltip.getBoundingClientRect();
      var margin = 8;
      var gap = 12;
      var left = rect.left + rect.width / 2 - tipRect.width / 2;
      left = Math.max(margin, Math.min(left, window.innerWidth - tipRect.width - margin));

      var top = rect.top - tipRect.height - gap;
      var placement = "top";

      if (top < margin) {
        top = rect.bottom + gap;
        placement = "bottom";
      }

      if (top + tipRect.height > window.innerHeight - margin) {
        top = Math.max(margin, window.innerHeight - tipRect.height - margin);
      }

      tooltip.style.left = Math.round(left) + "px";
      tooltip.style.top = Math.round(top) + "px";
      tooltip.setAttribute("data-placement", placement);

      var arrowLeft = rect.left + rect.width / 2 - left;
      arrowLeft = Math.max(14, Math.min(arrowLeft, tipRect.width - 14));
      tooltip.style.setProperty("--arrow-left", Math.round(arrowLeft) + "px");
    }

    function hide() {
      if (!active) return;
      active.removeAttribute("aria-describedby");
      active = null;
      tooltip.classList.remove("is-visible");
      tooltip.setAttribute("aria-hidden", "true");
    }

    function show(trigger) {
      var term = byId[trigger.getAttribute("data-term")];
      if (!term) return;

      if (active && active !== trigger) hide();

      active = trigger;
      nameEl.textContent = term.term;
      defEl.textContent = term.definition;
      trigger.setAttribute("aria-describedby", "term-tooltip");
      tooltip.classList.add("is-visible");
      tooltip.setAttribute("aria-hidden", "false");
      position(trigger);
    }

    triggers.forEach(function (trigger) {
      trigger.setAttribute("tabindex", "0");

      if (canHover) {
        trigger.addEventListener("mouseenter", function () {
          show(trigger);
        });

        trigger.addEventListener("mouseleave", function () {
          if (active === trigger && document.activeElement !== trigger) hide();
        });
      }

      trigger.addEventListener("focus", function () {
        show(trigger);
      });

      trigger.addEventListener("blur", function () {
        if (active === trigger) hide();
      });

      trigger.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        show(trigger);
      });

      trigger.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          show(trigger);
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest("[data-term]")) hide();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") hide();
    });

    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);

    Array.prototype.slice
      .call(document.querySelectorAll(".key-ideas-box"))
      .forEach(function (box) {
        if (!box.querySelector(".term") || box.querySelector(".term-hint")) return;
        var hint = document.createElement("p");
        hint.className = "term-hint";
        hint.textContent =
          "Las palabras con subrayado punteado muestran su definición al pasar el cursor o al enfocarlas con el teclado.";
        box.appendChild(hint);
      });
  }

  /* ------------------------------------------------------------------ */
  /* Volver arriba                                                       */
  /* ------------------------------------------------------------------ */

  function initGoTop() {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "go-top";
    button.setAttribute("aria-label", "Volver arriba");
    button.innerHTML = ICONS.arrowUp;
    document.body.appendChild(button);

    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    button.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });

    function update() {
      button.classList.toggle("is-visible", window.scrollY > 600);
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------ */
  /* Color del tema                                                      */
  /* ------------------------------------------------------------------ */

  function applyTopicColor() {
    if (!topic) return;
    document.documentElement.style.setProperty("--topic-color", topic.color);
    document.documentElement.style.setProperty("--topic-soft", topic.colorSoft);
    document.documentElement.style.setProperty("--topic-dark", topic.colorDark);
  }

  /* ------------------------------------------------------------------ */
  /* Arranque                                                            */
  /* ------------------------------------------------------------------ */

  applyTopicColor();
  renderHeader();
  renderFooter();
  renderBreadcrumbs();
  renderTopicCards();
  renderFeaturedPages();
  renderPageCards();
  renderTopicStats();
  renderGlossary();
  renderToc();
  renderPrevNext();
  initSearch();
  initTermTooltips();
  initGoTop();
})();
