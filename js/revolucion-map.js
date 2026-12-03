/*
 * Portal Educativo Historia
 * Mapa interactivo de «La Revolución China» (1911–1949).
 *
 * La base provincial es esquemática y las categorías indican control
 * efectivo aproximado, no fronteras jurídicas ni líneas de frente exactas.
 */

(function () {
  "use strict";

  var host = document.querySelector("[data-rev-map]");
  if (!host || !window.CHINA_MAP) return;

  var data = window.CHINA_MAP;

  var svg = host.querySelector("[data-map-svg]");
  var range = host.querySelector("[data-map-range]");
  var prev = host.querySelector("[data-map-prev]");
  var next = host.querySelector("[data-map-next]");
  var kicker = host.querySelector("[data-map-kicker]");
  var yearEl = host.querySelector("[data-map-year]");
  var titleEl = host.querySelector("[data-map-title]");
  var dateEl = host.querySelector("[data-map-date]");
  var descEl = host.querySelector("[data-map-desc]");
  var changesEl = host.querySelector("[data-map-changes]");
  var legendEl = host.querySelector("[data-map-legend]");
  var detailEl = host.querySelector("[data-map-detail]");
  var ticksEl = host.querySelector("[data-map-ticks]");
  var noteEl = host.querySelector("[data-map-note]");
  var statusEl = host.querySelector("[data-map-status]");

  if (
    !svg ||
    !range ||
    !prev ||
    !next ||
    !kicker ||
    !yearEl ||
    !titleEl ||
    !dateEl ||
    !descEl ||
    !changesEl ||
    !legendEl ||
    !detailEl ||
    !ticksEl
  ) {
    return;
  }

  var CATEGORIES = {
    qing: {
      label: "Fidelidad a la dinastía Qing",
      color: "#c9a227",
    },
    rebel: {
      label: "Provincias sublevadas",
      color: "#b23a2f",
    },
    roc: {
      label: "Gobierno central chino",
      color: "#5c6f8a",
    },
    warlord: {
      label: "Caudillos y provincias autónomas",
      color: "#d8b08c",
    },
    japan: {
      label: "Ocupación japonesa o Estados títeres",
      color: "#3f3f46",
    },
    contested: {
      label: "Control disputado o frente de guerra",
      color: "#e6d2b5",
    },
    ccpbase: {
      label: "Bases comunistas",
      color: "#b23a2f",
    },
    ccp: {
      label: "Control comunista",
      color: "#b23a2f",
    },
    ussr: {
      label: "Ocupación soviética",
      color: "#7b5ea7",
    },
    autonomy: {
      label: "Autonomía de hecho o fuera de control chino",
      color: "#9aa88f",
    },
    mongolia: {
      label: "Mongolia exterior",
      color: "#9aa88f",
    },
    foreign: {
      label: "Colonias extranjeras",
      color: "#6f8fa3",
    },
  };

  var CATEGORY_ORDER = [
    "qing",
    "rebel",
    "roc",
    "warlord",
    "japan",
    "contested",
    "ccpbase",
    "ccp",
    "ussr",
    "autonomy",
    "mongolia",
    "foreign",
  ];

  var PERIODS = [
    {
      year: "1911",
      title: "El derrumbe del imperio",
      date: "Octubre–diciembre de 1911",
      description:
        "La Revolución de Xinhai se extiende desde Wuchang hacia el sur y el centro. Varias provincias rompen con la dinastía Qing, mientras el norte, Manchuria y el noroeste siguen bajo autoridades imperiales o locales.",
      defaultControl: "qing",
      controls: {
        14: "rebel",
        32: "rebel",
        33: "rebel",
        34: "rebel",
        35: "rebel",
        36: "rebel",
        42: "rebel",
        43: "rebel",
        44: "rebel",
        45: "rebel",
        51: "rebel",
        52: "rebel",
        53: "rebel",
        61: "rebel",
        54: "autonomy",
        71: "japan",
        81: "foreign",
        82: "foreign",
      },
      labels: {
        qing: "Fidelidad a la dinastía Qing",
        rebel: "Provincias sublevadas",
        autonomy: "Autonomía de hecho",
        japan: "Control japonés",
        foreign: "Colonias extranjeras",
      },
      changes: [
        "El levantamiento de Wuchang, el 10 de octubre, desencadena la revolución.",
        "Catorce provincias rompen con el Qing entre octubre y noviembre.",
        "El norte, Manchuria y el noroeste siguen bajo control imperial o local.",
      ],
      markers: [
        { id: "wuhan", label: "Wuchang", type: "event", dy: 15 },
        { id: "nanjing", label: "Nankín", type: "event", anchor: "end", dx: -9 },
        { id: "beijing", label: "Pekín", type: "capital" },
        { id: "ulaanbaatar", label: "Ulán Bator", type: "event" },
        { id: "lhasa", label: "Lhasa", type: "event" },
      ],
      aria:
        "Mapa esquemático de China a finales de 1911. Las provincias sublevadas se concentran en el sur y el centro; el norte y las fronteras siguen bajo control Qing. Mongolia y Tíbet actúan de hecho con autonomía.",
      note:
        "Instantánea simplificada de finales de 1911. Las secesiones fueron rápidas y desiguales; varias provincias cambiaron de bando más de una vez.",
    },
    {
      year: "1912",
      title: "Una república sin centro",
      date: "1912–1915",
      description:
        "La República de China nace en enero de 1912, pero el poder real está fragmentado. El gobierno de Pekín tiene autoridad nominal sobre el país; los gobernadores militares conservan ejércitos y finanzas propias, y Mongolia y Tíbet quedan fuera de su control efectivo.",
      defaultControl: "roc",
      controls: {
        15: "warlord",
        21: "warlord",
        22: "warlord",
        23: "warlord",
        61: "warlord",
        62: "warlord",
        63: "warlord",
        64: "warlord",
        65: "warlord",
        54: "autonomy",
        71: "japan",
        81: "foreign",
        82: "foreign",
      },
      labels: {
        roc: "Gobierno de Pekín (autoridad nominal)",
        warlord: "Caudillos provinciales y zonas remotas",
        autonomy: "Autonomía de hecho",
        japan: "Control japonés",
        foreign: "Colonias extranjeras",
      },
      changes: [
        "La República se proclama en enero y el último emperador Qing abdica en febrero.",
        "Yuan Shikai gobierna desde Pekín, pero negocia con poderes provinciales.",
        "Mongolia y Tíbet quedan fuera del control efectivo del nuevo gobierno.",
      ],
      markers: [
        { id: "beijing", label: "Pekín", type: "capital" },
        { id: "nanjing", label: "Nankín", type: "event", anchor: "end", dx: -9 },
        { id: "ulaanbaatar", label: "Ulán Bator", type: "event" },
        { id: "lhasa", label: "Lhasa", type: "event" },
      ],
      aria:
        "Mapa esquemático de China entre 1912 y 1915. El gobierno de Pekín ejerce una autoridad nominal; los caudillos controlan las provincias remotas y Mongolia y Tíbet actúan con autonomía.",
      note:
        "La autoridad del gobierno central era más formal que real. El mapa marca como «caudillos» las regiones donde el poder militar local era más fuerte.",
    },
    {
      year: "1916",
      title: "La era de los señores de la guerra",
      date: "1916–1928",
      description:
        "La muerte de Yuan Shikai abre una década de fragmentación militar. Las cliques Zhili, Anhui y Fengtian se disputan el gobierno de Pekín, mientras los caudillos controlan provincias enteras y cobran sus propios impuestos.",
      defaultControl: "warlord",
      controls: {
        11: "roc",
        12: "roc",
        13: "roc",
        37: "roc",
        41: "roc",
        54: "autonomy",
        71: "japan",
        81: "foreign",
        82: "foreign",
      },
      labels: {
        roc: "Gobierno de Pekín (control directo limitado)",
        warlord: "Caudillos y cliques militares",
        autonomy: "Autonomía de hecho",
        japan: "Control japonés",
        foreign: "Colonias extranjeras",
      },
      changes: [
        "La muerte de Yuan Shikai en 1916 abre una década de fragmentación.",
        "Las cliques militares se disputan el gobierno de Pekín y el control del norte.",
        "Los caudillos provinciales gobiernan con ejércitos y finanzas propias.",
      ],
      markers: [
        { id: "beijing", label: "Pekín", type: "capital" },
        { id: "shenyang", label: "Mukden", type: "event", anchor: "end", dx: -9 },
        { id: "taiyuan", label: "Taiyuan", type: "event" },
        { id: "guangzhou", label: "Cantón", type: "event", anchor: "end", dx: -9 },
        { id: "kunming", label: "Kunming", type: "event" },
      ],
      aria:
        "Mapa esquemático de China durante la era de los señores de la guerra, entre 1916 y 1928. El gobierno de Pekín controla solo una parte del norte y el país está fragmentado entre cliques militares.",
      note:
        "Las fronteras entre cliques cambiaron muchas veces. El mapa muestra las áreas de influencia dominantes, no un reparto estable.",
    },
    {
      year: "1928",
      title: "La reunificación nominal",
      date: "1928–1930",
      description:
        "La Expedición del Norte lleva al Kuomintang al poder en Nankín. Zhang Xueliang reconoce al gobierno nacionalista y Manchuria se integra nominalmente, pero los caudillos provinciales conservan cuotas importantes de poder.",
      defaultControl: "roc",
      controls: {
        14: "warlord",
        15: "warlord",
        21: "warlord",
        22: "warlord",
        23: "warlord",
        45: "warlord",
        61: "warlord",
        62: "warlord",
        63: "warlord",
        64: "warlord",
        65: "warlord",
        54: "autonomy",
        71: "japan",
        81: "foreign",
        82: "foreign",
      },
      labels: {
        roc: "Gobierno nacionalista de Nankín",
        warlord: "Caudillos aliados con autonomía",
        autonomy: "Autonomía de hecho",
        japan: "Control japonés",
        foreign: "Colonias extranjeras",
      },
      changes: [
        "La Expedición del Norte culmina con la llegada del Kuomintang a Nankín.",
        "Zhang Xueliang reconoce a Nankín y Manchuria se integra de forma nominal.",
        "Los caudillos provinciales siguen controlando ejércitos y recursos locales.",
      ],
      markers: [
        { id: "nanjing", label: "Nankín", type: "capital", anchor: "end", dx: -9 },
        { id: "beijing", label: "Pekín", type: "event" },
        { id: "shenyang", label: "Shenyang", type: "event", anchor: "end", dx: -9 },
        { id: "taiyuan", label: "Taiyuan", type: "event" },
        { id: "guangzhou", label: "Cantón", type: "event", anchor: "end", dx: -9 },
      ],
      aria:
        "Mapa esquemático de China en 1928. El gobierno nacionalista de Nankín ejerce una unificación nominal, mientras los caudillos aliados mantienen autonomía en varias regiones y Tíbet sigue fuera de su control.",
      note:
        "La unificación fue más formal que real: el gobierno de Nankín dependía de alianzas con señores de la guerra locales.",
    },
    {
      year: "1931",
      title: "Manchuria bajo control japonés",
      date: "1931–1936",
      description:
        "El incidente de Mukden abre la ocupación japonesa de Manchuria. En 1932 Japón crea el Estado títere de Manchukuo. El gobierno de Nankín enfrenta a la vez la presión exterior, la autonomía de los caudillos y las bases comunistas.",
      defaultControl: "roc",
      controls: {
        14: "warlord",
        15: "warlord",
        21: "japan",
        22: "japan",
        23: "japan",
        45: "warlord",
        61: "warlord",
        62: "warlord",
        63: "warlord",
        64: "warlord",
        65: "warlord",
        54: "autonomy",
        71: "japan",
        81: "foreign",
        82: "foreign",
      },
      labels: {
        roc: "Gobierno nacionalista de Nankín",
        japan: "Control japonés y Manchukuo",
        warlord: "Caudillos y provincias autónomas",
        autonomy: "Autonomía de hecho",
        foreign: "Colonias extranjeras",
      },
      changes: [
        "El incidente de Mukden, en septiembre de 1931, inicia la ocupación de Manchuria.",
        "Japón crea Manchukuo en 1932 y lo presenta como un Estado independiente.",
        "Nankín afronta la presión japonesa, los caudillos y las bases comunistas.",
      ],
      markers: [
        { id: "nanjing", label: "Nankín", type: "capital", anchor: "end", dx: -9 },
        { id: "ruijin", label: "Ruijin", type: "base" },
        { id: "shenyang", label: "Shenyang", type: "event", anchor: "end", dx: -9 },
        { id: "beijing", label: "Pekín", type: "event" },
      ],
      aria:
        "Mapa esquemático de China entre 1931 y 1936. Japón ocupa Manchuria y crea Manchukuo; el gobierno de Nankín controla el resto con dificultades y los comunistas tienen una base en Ruijin.",
      note:
        "En 1931 se proclamó la República Soviética China en Ruijin. En 1934 los comunistas iniciaron la Larga Marcha hacia el norte.",
    },
    {
      year: "1937",
      title: "La ocupación japonesa",
      date: "1937–1945",
      description:
        "La invasión japonesa a gran escala ocupa las costas, las grandes ciudades y buena parte del norte. El gobierno nacionalista se repliega a Chongqing; los comunistas mantienen bases rurales y Japón instala gobiernos títeres.",
      defaultControl: "roc",
      controls: {
        11: "japan",
        12: "japan",
        13: "japan",
        14: "japan",
        15: "japan",
        21: "japan",
        22: "japan",
        23: "japan",
        31: "japan",
        32: "japan",
        33: "japan",
        34: "japan",
        35: "japan",
        36: "japan",
        37: "japan",
        41: "contested",
        42: "contested",
        43: "contested",
        44: "japan",
        45: "contested",
        46: "japan",
        53: "contested",
        71: "japan",
        54: "autonomy",
        81: "foreign",
        82: "foreign",
      },
      labels: {
        roc: "Retaguardia nacionalista (Chongqing)",
        japan: "Control japonés y Estados títeres",
        contested: "Frente de guerra y control disputado",
        autonomy: "Autonomía de hecho",
        foreign: "Colonias extranjeras",
      },
      changes: [
        "En julio de 1937 comienza la invasión japonesa a gran escala.",
        "Japón ocupa las costas, las grandes ciudades y buena parte del norte.",
        "El gobierno nacionalista se repliega a Chongqing; los comunistas resisten en bases rurales.",
      ],
      markers: [
        { id: "chongqing", label: "Chongqing", type: "capital" },
        { id: "yanan", label: "Yan'an", type: "base" },
        { id: "nanjing", label: "Nankín", type: "event", anchor: "end", dx: -9 },
        { id: "shanghai", label: "Shanghái", type: "event" },
        { id: "beijing", label: "Pekín", type: "event" },
      ],
      aria:
        "Mapa esquemático de China durante la guerra sino-japonesa, entre 1937 y 1945. Japón ocupa las costas y buena parte del norte; el gobierno nacionalista se repliega a Chongqing y los comunistas mantienen bases rurales.",
      note:
        "El mapa simplifica un frente muy móvil: la ocupación japonesa convivió con gobiernos títeres, guerrillas comunistas y zonas nacionalistas.",
    },
    {
      year: "1945",
      title: "El regreso y la guerra civil",
      date: "1945–1946",
      description:
        "La rendición de Japón devuelve Manchuria y Taiwán a China, pero la guerra civil se reanuda. La URSS ocupa Manchuria y los comunistas amplían sus bases en el norte mientras el gobierno nacionalista vuelve a Nankín.",
      defaultControl: "roc",
      controls: {
        13: "ccpbase",
        14: "ccpbase",
        21: "ussr",
        22: "ussr",
        23: "ussr",
        37: "ccpbase",
        41: "ccpbase",
        42: "ccpbase",
        61: "ccpbase",
        54: "autonomy",
        81: "foreign",
        82: "foreign",
      },
      labels: {
        roc: "Gobierno nacionalista",
        ussr: "Ocupación soviética de Manchuria",
        ccpbase: "Bases comunistas",
        autonomy: "Autonomía de hecho",
        foreign: "Colonias extranjeras",
      },
      changes: [
        "La rendición de Japón en agosto de 1945 devuelve Manchuria y Taiwán a China.",
        "La URSS ocupa Manchuria y entrega armas y territorio a los comunistas.",
        "La guerra civil se reanuda mientras el gobierno nacionalista vuelve a Nankín.",
      ],
      markers: [
        { id: "nanjing", label: "Nankín", type: "capital", anchor: "end", dx: -9 },
        { id: "yanan", label: "Yan'an", type: "base" },
        { id: "shenyang", label: "Shenyang", type: "event", anchor: "end", dx: -9 },
        { id: "taipei", label: "Taipéi", type: "event" },
        { id: "chongqing", label: "Chongqing", type: "event" },
      ],
      aria:
        "Mapa esquemático de China entre 1945 y 1946. Manchuria está bajo ocupación soviética; el gobierno nacionalista controla la mayor parte del país y los comunistas tienen bases en el norte. Taiwán vuelve a soberanía china.",
      note:
        "Las bases comunistas eran rurales y dispersas; el mapa las exagera para hacerlas visibles. La retirada soviética de Manchuria se completó en 1946.",
    },
    {
      year: "1949",
      title: "Nace la República Popular",
      date: "Octubre–diciembre de 1949",
      description:
        "El Ejército Popular de Liberación controla la China continental. El gobierno nacionalista se retira a Taiwán. Tíbet sigue de hecho bajo su propio gobierno hasta 1951 y Hong Kong y Macao continúan bajo administración colonial.",
      defaultControl: "ccp",
      controls: {
        46: "roc",
        54: "autonomy",
        71: "roc",
        81: "foreign",
        82: "foreign",
      },
      labels: {
        ccp: "Control comunista (República Popular China)",
        roc: "República de China",
        autonomy: "Autonomía de hecho hasta 1951",
        foreign: "Colonias extranjeras",
      },
      changes: [
        "El 1 de octubre de 1949 Mao proclama la República Popular China en Pekín.",
        "El Ejército Popular de Liberación controla la China continental.",
        "El gobierno nacionalista se retira a Taiwán; Hainan resiste hasta 1950.",
      ],
      markers: [
        { id: "beijing", label: "Pekín", type: "capital" },
        { id: "nanjing", label: "Nankín", type: "event", anchor: "end", dx: -9 },
        { id: "guangzhou", label: "Cantón", type: "event", anchor: "end", dx: -9 },
        { id: "chongqing", label: "Chongqing", type: "event" },
        { id: "taipei", label: "Taipéi", type: "capital" },
        { id: "lhasa", label: "Lhasa", type: "event" },
        { id: "hongkong", label: "Hong Kong", type: "event" },
      ],
      aria:
        "Mapa esquemático de China a finales de 1949. El Partido Comunista controla la China continental; la República de China conserva Taiwán y Hainan, Tíbet mantiene autonomía de hecho y Hong Kong y Macao siguen bajo administración colonial.",
      note:
        "Hainan fue ocupada por el Ejército Popular en mayo de 1950 y Tíbet en 1951. El mapa muestra el final de 1949.",
    },
  ];

  var state = { index: 0 };

  function controlFor(code, period) {
    return period.controls[code] || period.defaultControl;
  }

  function labelFor(category, period) {
    return (period.labels && period.labels[category]) || CATEGORIES[category].label;
  }

  function buildSvg() {
    var parts = [];

    parts.push("<defs>");
    parts.push(
      '<pattern id="rev-map-contested" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
        '<rect width="7" height="7" fill="#e6d2b5"/>' +
        '<line x1="0" y1="0" x2="0" y2="7" stroke="#9c7b52" stroke-width="2"/>' +
        "</pattern>"
    );
    parts.push(
      '<pattern id="rev-map-ccp-base" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
        '<rect width="8" height="8" fill="#f3d6d3"/>' +
        '<line x1="0" y1="0" x2="0" y2="8" stroke="#b23a2f" stroke-width="2.6"/>' +
        "</pattern>"
    );
    parts.push("</defs>");

    parts.push(
      '<path class="rev-map-mongolia" data-control="mongolia" d="' +
        data.mongolia +
        '"><title>Mongolia exterior</title></path>'
    );

    parts.push('<g class="rev-map-provinces">');
    data.provinces.forEach(function (province) {
      parts.push(
        '<path class="rev-map-province" data-code="' +
          province.code +
          '" data-name="' +
          province.name +
          '" d="' +
          province.d +
          '"><title>' +
          province.name +
          "</title></path>"
      );
    });
    parts.push("</g>");

    parts.push('<g class="rev-map-regions" aria-hidden="true">');
    parts.push('<text class="rev-map-region-label" x="409" y="77" text-anchor="middle">MONGOLIA</text>');
    parts.push('<text class="rev-map-region-label" x="232" y="390" text-anchor="middle">TÍBET</text>');
    parts.push('<text class="rev-map-region-label" x="610" y="128" text-anchor="middle">MANCHURIA</text>');
    parts.push(
      '<text class="rev-map-region-label" data-region="taiwan" x="600" y="425" text-anchor="start">TAIWÁN</text>'
    );
    parts.push("</g>");

    parts.push('<g class="rev-map-markers" data-map-markers></g>');
    svg.innerHTML = parts.join("");
  }

  function renderMarkers(period) {
    var group = svg.querySelector("[data-map-markers]");
    if (!group) return;

    var cities = {};
    data.cities.forEach(function (city) {
      cities[city.id] = city;
    });

    var parts = [];
    (period.markers || []).forEach(function (marker) {
      var city = cities[marker.id];
      if (!city) return;

      var anchor = marker.anchor || (city.x > 590 ? "end" : "start");
      var dx = marker.dx != null ? marker.dx : anchor === "end" ? -9 : 9;
      var dy = marker.dy != null ? marker.dy : 4;

      parts.push(
        '<g class="rev-map-marker rev-map-marker--' +
          marker.type +
          '" transform="translate(' +
          city.x +
          " " +
          city.y +
          ')">'
      );

      if (marker.type === "capital" || marker.type === "base") {
        parts.push('<circle class="rev-map-marker-halo" r="' + (marker.type === "capital" ? 7 : 6) + '"/>');
      }
      parts.push('<circle class="rev-map-marker-dot" r="' + (marker.type === "capital" ? 3.6 : 3) + '"/>');
      parts.push(
        '<text x="' +
          dx +
          '" y="' +
          dy +
          '" text-anchor="' +
          anchor +
          '">' +
          marker.label +
          "</text>"
      );
      parts.push("</g>");
    });

    group.innerHTML = parts.join("");
  }

  function renderLegend(period) {
    var counts = {};
    data.provinces.forEach(function (province) {
      var control = controlFor(province.code, period);
      counts[control] = (counts[control] || 0) + 1;
    });
    counts.mongolia = 1;

    legendEl.innerHTML = CATEGORY_ORDER.filter(function (category) {
      return counts[category];
    })
      .sort(function (a, b) {
        return counts[b] - counts[a] || CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b);
      })
      .map(function (category) {
        return (
          '<span class="rev-map-legend-item">' +
          '<span class="rev-map-swatch rev-map-swatch--' +
          category +
          '"></span>' +
          labelFor(category, period) +
          "</span>"
        );
      })
      .join("");
  }

  function renderDetail(period) {
    var groups = {};

    data.provinces.forEach(function (province) {
      var control = controlFor(province.code, period);
      if (!groups[control]) groups[control] = [];
      groups[control].push(province.name);
    });

    groups.mongolia = ["Mongolia exterior"];

    detailEl.innerHTML =
      "<dl>" +
      CATEGORY_ORDER.filter(function (category) {
        return groups[category] && groups[category].length;
      })
        .map(function (category) {
          return (
            "<dt>" +
            labelFor(category, period) +
            "</dt><dd>" +
            groups[category].join(", ") +
            "</dd>"
          );
        })
        .join("") +
      "</dl>";
  }

  function renderPeriod(index) {
    var period = PERIODS[index];
    if (!period) return;

    state.index = index;
    range.value = String(index);
    range.setAttribute("aria-valuetext", period.year + ": " + period.title);

    var paths = svg.querySelectorAll(".rev-map-province");
    Array.prototype.forEach.call(paths, function (path) {
      var code = path.getAttribute("data-code");
      var control = controlFor(code, period);
      path.setAttribute("data-control", control);

      var title = path.querySelector("title");
      if (title) {
        title.textContent = path.getAttribute("data-name") + ": " + labelFor(control, period);
      }
    });

    var mongolia = svg.querySelector(".rev-map-mongolia");
    if (mongolia) {
      var mongoliaTitle = mongolia.querySelector("title");
      if (mongoliaTitle) {
        mongoliaTitle.textContent = labelFor("mongolia", period);
      }
    }

    renderMarkers(period);

    var taiwanLabel = svg.querySelector('[data-region="taiwan"]');
    if (taiwanLabel) {
      var hasTaipei = (period.markers || []).some(function (marker) {
        return marker.id === "taipei";
      });
      taiwanLabel.setAttribute("visibility", hasTaipei ? "hidden" : "visible");
    }

    kicker.textContent = "Periodo " + (index + 1) + " de " + PERIODS.length;
    yearEl.textContent = period.year;
    titleEl.textContent = period.title;
    dateEl.textContent = period.date;
    descEl.textContent = period.description;
    changesEl.innerHTML = period.changes
      .map(function (change) {
        return "<li>" + change + "</li>";
      })
      .join("");
    if (noteEl) noteEl.textContent = period.note || "";

    renderLegend(period);
    renderDetail(period);

    Array.prototype.forEach.call(ticksEl.children, function (tick, tickIndex) {
      var active = tickIndex === index;
      tick.classList.toggle("is-active", active);
      tick.setAttribute("aria-pressed", active ? "true" : "false");
    });

    prev.disabled = index === 0;
    next.disabled = index === PERIODS.length - 1;

    svg.setAttribute("aria-label", period.aria);
    if (statusEl) statusEl.textContent = period.year + ". " + period.title + ".";
  }

  function buildTicks() {
    ticksEl.innerHTML = PERIODS.map(function (period, index) {
      return (
        '<button type="button" class="rev-map-tick" data-map-tick="' +
        index +
        '" aria-label="Ir a ' +
        period.year +
        ': ' +
        period.title +
        '" aria-pressed="false">' +
        period.year +
        "</button>"
      );
    }).join("");
  }

  function go(delta) {
    var index = Math.max(0, Math.min(PERIODS.length - 1, state.index + delta));
    if (index !== state.index) renderPeriod(index);
  }

  range.setAttribute("max", String(PERIODS.length - 1));
  buildSvg();
  buildTicks();

  range.addEventListener("input", function () {
    renderPeriod(Number(range.value));
  });

  prev.addEventListener("click", function () {
    go(-1);
  });

  next.addEventListener("click", function () {
    go(1);
  });

  ticksEl.addEventListener("click", function (event) {
    var tick = event.target.closest("[data-map-tick]");
    if (!tick) return;
    renderPeriod(Number(tick.getAttribute("data-map-tick")));
  });

  renderPeriod(0);
})();
