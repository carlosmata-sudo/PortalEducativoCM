/*
 * Portal Educativo Historia
 * Gráfica interactiva de «China en la actualidad».
 *
 * Los datos de las cuatro series provienen de las figuras del artículo de
 * James A. Dorn (Cato Journal, 2023), construidas con datos del Banco Mundial
 * y del National Economic Research Institute (NERI).
 */

(function () {
  "use strict";

  var host = document.querySelector("[data-econ-chart]");
  if (!host) return;

  var tabs = Array.prototype.slice.call(host.querySelectorAll("[data-chart-key]"));
  var panel = host.querySelector("[data-chart-panel]");
  var svg = host.querySelector("[data-chart-svg]");
  var tooltip = host.querySelector("[data-chart-tooltip]");
  var note = host.querySelector("[data-chart-note]");
  var tableHost = host.querySelector("[data-chart-table]");
  var legend = host.querySelector("[data-chart-legend]");

  if (!tabs.length || !panel || !svg || !tooltip || !note || !tableHost) return;

  var W = 760;
  var H = 360;
  var M = { top: 24, right: 24, bottom: 46, left: 64 };

  var DATA = {
    gdp: {
      tab: "PIB real",
      title: "Producto interno bruto real",
      subtitle: "Billones de dólares constantes de 2015",
      type: "line",
      yMax: 16,
      yTicks: [0, 4, 8, 12, 16],
      digits: 1,
      unitShort: "billones",
      markers: [
        { year: 1978, label: "Reformas" },
        { year: 2001, label: "OMC" },
      ],
      aria:
        "Gráfica de línea del PIB real de China entre 1960 y 2021. Pasa de 0,16 billones en 1960 a 15,8 billones en 2021.",
      note:
        "La serie empieza en 1960 para mostrar el estancamiento anterior a 1978. El artículo de Dorn redondea el PIB de 2019 a casi 16 billones; la serie de la figura llega a 15,8 billones en 2021.",
      columns: ["Año", "PIB real (billones de US$ de 2015)"],
      values: [
        [1960, 0.1589], [1961, 0.1156], [1962, 0.1091], [1963, 0.1204],
        [1964, 0.1422], [1965, 0.1664], [1966, 0.1841], [1967, 0.1735],
        [1968, 0.1663], [1969, 0.1945], [1970, 0.2321], [1971, 0.2484],
        [1972, 0.2579], [1973, 0.2779], [1974, 0.2843], [1975, 0.3091],
        [1976, 0.3043], [1977, 0.3273], [1978, 0.3644], [1979, 0.3921],
        [1980, 0.4228], [1981, 0.4444], [1982, 0.4845], [1983, 0.5366],
        [1984, 0.6182], [1985, 0.7012], [1986, 0.7639], [1987, 0.8530],
        [1988, 0.9487], [1989, 0.9886], [1990, 1.0274], [1991, 1.1225],
        [1992, 1.2822], [1993, 1.4602], [1994, 1.6506], [1995, 1.8314],
        [1996, 2.0131], [1997, 2.1991], [1998, 2.3716], [1999, 2.5533],
        [2000, 2.7701], [2001, 3.0010], [2002, 3.2751], [2003, 3.6039],
        [2004, 3.9684], [2005, 4.4205], [2006, 4.9829], [2007, 5.6920],
        [2008, 6.2413], [2009, 6.8279], [2010, 7.5541], [2011, 8.2756],
        [2012, 8.9263], [2013, 9.6196], [2014, 10.3339], [2015, 11.0616],
        [2016, 11.8191], [2017, 12.6402], [2018, 13.4934], [2019, 14.2963],
        [2020, 14.6165], [2021, 15.8019],
      ],
    },
    soe: {
      tab: "Empresas estatales",
      title: "Peso de las empresas estatales",
      subtitle: "Porcentaje de la producción industrial bruta",
      type: "bar",
      digits: 1,
      unitShort: "%",
      aria:
        "Gráfica de barras apiladas: en 1978 las empresas estatales producían 77,6 % de la producción industrial y las privadas 22,4 %. En 2016, las estatales producían 20 % y las privadas 80 %.",
      note:
        "La participación estatal cayó en términos relativos porque crecieron las empresas privadas y colectivas. Las empresas estatales siguieron existiendo y creciendo en términos absolutos, sobre todo en energía, finanzas y transporte.",
      columns: ["Año", "Empresas estatales (%)", "Empresas privadas (%)"],
      values: [
        [1978, 77.6, 22.4],
        [2016, 20, 80],
      ],
    },
    market: {
      tab: "Mercantilización",
      title: "Índice de mercantilización",
      subtitle: "Escala de 0 a 10 del National Economic Research Institute",
      type: "line",
      yMax: 10,
      yTicks: [0, 2, 4, 6, 8, 10],
      digits: 2,
      unitShort: "puntos",
      markers: [
        { year: 2008, label: "Crisis" },
      ],
      aria:
        "Gráfica de línea del índice de mercantilización de China: 3,78 en 1997, 7,06 en 2007 y 8,19 en 2019.",
      note:
        "El índice mide el avance relativo de las provincias chinas hacia una economía de mercado, no la libertad económica absoluta. Se estancó después de la crisis financiera de 2008 y volvió a subir lentamente desde 2013.",
      columns: ["Año", "Índice de mercantilización"],
      values: [
        [1997, 3.78], [1998, 3.89], [1999, 4.04], [2000, 4.19],
        [2001, 4.48], [2002, 4.85], [2003, 5.34], [2004, 5.90],
        [2005, 6.44], [2006, 6.84], [2007, 7.06], [2008, 6.79],
        [2009, 6.90], [2010, 6.88], [2011, 6.83], [2012, 7.00],
        [2013, 7.39], [2014, 7.66], [2015, 7.82], [2016, 7.68],
        [2017, 8.05], [2018, 8.25], [2019, 8.19],
      ],
    },
    trade: {
      tab: "Comercio",
      title: "Comercio exterior y PIB",
      subtitle: "Exportaciones más importaciones como porcentaje del PIB",
      type: "line",
      yMax: 70,
      yTicks: [0, 20, 40, 60],
      digits: 1,
      unitShort: "% del PIB",
      markers: [
        { year: 1978, label: "Reformas" },
        { year: 2001, label: "OMC" },
      ],
      aria:
        "Gráfica de línea de la relación comercio-PIB de China: 9,65 % en 1978, un máximo de 64,48 % en 2006 y 35,89 % en 2019.",
      note:
        "El máximo de 2006 no significa que el comercio haya caído después: el volumen siguió aumentando, pero el mercado interno creció más rápido. China es hoy una de las mayores naciones comerciales del mundo.",
      columns: ["Año", "Comercio (% del PIB)"],
      values: [
        [1960, 8.73], [1961, 7.36], [1962, 6.96], [1963, 6.87],
        [1964, 6.63], [1965, 6.83], [1966, 6.73], [1967, 6.25],
        [1968, 6.22], [1969, 5.45], [1970, 4.95], [1971, 4.92],
        [1972, 5.76], [1973, 8.00], [1974, 10.33], [1975, 9.55],
        [1976, 8.84], [1977, 8.38], [1978, 9.65], [1979, 11.09],
        [1980, 12.42], [1981, 14.90], [1982, 14.22], [1983, 13.57],
        [1984, 15.77], [1985, 20.69], [1986, 19.90], [1987, 20.75],
        [1988, 23.03], [1989, 19.13], [1990, 22.20], [1991, 24.07],
        [1992, 26.10], [1993, 25.90], [1994, 35.77], [1995, 34.28],
        [1996, 33.81], [1997, 34.53], [1998, 32.42], [1999, 33.52],
        [2000, 39.41], [2001, 38.53], [2002, 42.75], [2003, 51.80],
        [2004, 59.51], [2005, 62.21], [2006, 64.48], [2007, 62.19],
        [2008, 57.61], [2009, 45.18], [2010, 50.72], [2011, 50.74],
        [2012, 48.27], [2013, 46.74], [2014, 44.91], [2015, 39.46],
        [2016, 36.89], [2017, 37.63], [2018, 37.57], [2019, 35.89],
        [2020, 34.75], [2021, 37.47],
      ],
    },
  };

  var state = { key: "gdp", geom: null, index: null };

  function decimal(value, digits) {
    return Number(value).toFixed(digits).replace(".", ",");
  }

  function xOf(year, xmin, xmax) {
    return M.left + ((year - xmin) / (xmax - xmin)) * (W - M.left - M.right);
  }

  function yOf(value, yMax) {
    return M.top + (H - M.top - M.bottom) * (1 - value / yMax);
  }

  function lineChart(cfg) {
    var values = cfg.values;
    var xmin = values[0][0];
    var xmax = values[values.length - 1][0];
    var plotW = W - M.left - M.right;
    var parts = [];

    parts.push(
      '<defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#8a2f2b" stop-opacity="0.18"/>' +
        '<stop offset="100%" stop-color="#8a2f2b" stop-opacity="0.01"/>' +
        "</linearGradient></defs>"
    );

    cfg.yTicks.forEach(function (tick) {
      var y = yOf(tick, cfg.yMax);
      parts.push(
        '<line class="chart-grid-line" x1="' + M.left + '" y1="' + y + '" x2="' + (W - M.right) + '" y2="' + y + '"/>'
      );
      parts.push(
        '<text class="chart-axis-label" x="' + (M.left - 10) + '" y="' + (y + 4) + '" text-anchor="end">' +
          decimal(tick, tick % 1 === 0 ? 0 : 1) +
        "</text>"
      );
    });

    var tickCount = 6;
    for (var t = 0; t < tickCount; t += 1) {
      var year = Math.round(xmin + ((xmax - xmin) * t) / (tickCount - 1));
      var x = xOf(year, xmin, xmax);
      parts.push(
        '<text class="chart-axis-label" x="' + x + '" y="' + (H - M.bottom + 20) + '" text-anchor="middle">' + year + "</text>"
      );
    }

    (cfg.markers || []).forEach(function (marker) {
      var mx = xOf(marker.year, xmin, xmax);
      parts.push(
        '<line class="chart-marker" x1="' + mx + '" y1="' + M.top + '" x2="' + mx + '" y2="' + (H - M.bottom) + '"/>'
      );
      parts.push(
        '<text class="chart-marker-label" x="' + mx + '" y="' + (M.top - 8) + '" text-anchor="middle">' + marker.label + "</text>"
      );
    });

    parts.push(
      '<line class="chart-axis-line" x1="' + M.left + '" y1="' + (H - M.bottom) + '" x2="' + (W - M.right) + '" y2="' + (H - M.bottom) + '"/>'
    );

    var path = values
      .map(function (point, index) {
        return (index === 0 ? "M" : "L") + xOf(point[0], xmin, xmax).toFixed(2) + " " + yOf(point[1], cfg.yMax).toFixed(2);
      })
      .join(" ");

    parts.push(
      '<path class="chart-area" d="' +
        path +
        " L " +
        xOf(xmax, xmin, xmax) +
        " " +
        yOf(0, cfg.yMax) +
        " L " +
        xOf(xmin, xmin, xmax) +
        " " +
        yOf(0, cfg.yMax) +
        ' Z"/>'
    );
    parts.push('<path class="chart-line" d="' + path + '"/>');

    var last = values[values.length - 1];
    parts.push(
      '<circle class="chart-point" cx="' + xOf(last[0], xmin, xmax) + '" cy="' + yOf(last[1], cfg.yMax) + '" r="4"/>'
    );

    parts.push(
      '<g data-chart-hover opacity="0">' +
        '<line class="chart-marker" x1="0" y1="' + M.top + '" x2="0" y2="' + (H - M.bottom) + '"/>' +
        '<circle class="chart-point" cx="0" cy="0" r="5"/>' +
      "</g>"
    );

    svg.innerHTML = parts.join("");
    state.geom = {
      cfg: cfg,
      xmin: xmin,
      xmax: xmax,
      plotW: plotW,
      xOf: function (year) { return xOf(year, xmin, xmax); },
      yOf: function (value) { return yOf(value, cfg.yMax); },
    };
  }

  function barChart(cfg) {
    var plotW = W - M.left - M.right;
    var plotH = H - M.top - M.bottom;
    var baseline = H - M.bottom;
    var parts = [];

    [0, 25, 50, 75, 100].forEach(function (tick) {
      var y = M.top + plotH * (1 - tick / 100);
      parts.push(
        '<line class="chart-grid-line" x1="' + M.left + '" y1="' + y + '" x2="' + (W - M.right) + '" y2="' + y + '"/>'
      );
      parts.push(
        '<text class="chart-axis-label" x="' + (M.left - 10) + '" y="' + (y + 4) + '" text-anchor="end">' + tick + "%</text>"
      );
    });

    var centers = [0.28, 0.72];
    var barWidth = Math.min(118, plotW * 0.26);

    cfg.values.forEach(function (row, index) {
      var center = M.left + plotW * centers[index];
      var stateHeight = (row[1] / 100) * plotH;
      var privateHeight = (row[2] / 100) * plotH;
      var stateY = baseline - stateHeight;
      var privateY = stateY - privateHeight;

      parts.push(
        '<rect class="chart-bar-state" x="' + (center - barWidth / 2) + '" y="' + stateY + '" width="' + barWidth + '" height="' + stateHeight + '">' +
          "<title>" + row[0] + ": empresas estatales " + decimal(row[1], 1) + "%</title>" +
        "</rect>"
      );
      parts.push(
        '<rect class="chart-bar-private" x="' + (center - barWidth / 2) + '" y="' + privateY + '" width="' + barWidth + '" height="' + privateHeight + '">' +
          "<title>" + row[0] + ": empresas privadas " + decimal(row[2], 1) + "%</title>" +
        "</rect>"
      );

      if (stateHeight > 20) {
        parts.push(
          '<text class="chart-bar-label" x="' + center + '" y="' + (stateY + stateHeight / 2 + 4) + '" text-anchor="middle">' +
            decimal(row[1], 1) + "%</text>"
        );
      }
      if (privateHeight > 20) {
        parts.push(
          '<text class="chart-bar-label" x="' + center + '" y="' + (privateY + privateHeight / 2 + 4) + '" text-anchor="middle">' +
            decimal(row[2], 1) + "%</text>"
        );
      }

      parts.push(
        '<text class="chart-bar-year" x="' + center + '" y="' + (baseline + 20) + '" text-anchor="middle">' + row[0] + "</text>"
      );
    });

    parts.push(
      '<line class="chart-axis-line" x1="' + M.left + '" y1="' + baseline + '" x2="' + (W - M.right) + '" y2="' + baseline + '"/>'
    );

    svg.innerHTML = parts.join("");
    state.geom = null;
  }

  function renderTable(cfg) {
    var rows = cfg.values
      .map(function (row) {
        if (cfg.type === "bar") {
          return "<tr><td>" + row[0] + "</td><td>" + decimal(row[1], 1) + "</td><td>" + decimal(row[2], 1) + "</td></tr>";
        }
        return "<tr><td>" + row[0] + "</td><td>" + decimal(row[1], cfg.digits) + "</td></tr>";
      })
      .join("");

    tableHost.innerHTML =
      '<table class="chart-table">' +
        "<caption>" + cfg.title + " · " + cfg.subtitle + "</caption>" +
        "<thead><tr>" +
          cfg.columns.map(function (column) { return "<th scope=\"col\">" + column + "</th>"; }).join("") +
        "</tr></thead>" +
        "<tbody>" + rows + "</tbody>" +
      "</table>";
  }

  function hideTooltip() {
    tooltip.hidden = true;
    var hover = svg.querySelector("[data-chart-hover]");
    if (hover) hover.setAttribute("opacity", "0");
    if (state.geom) svg.setAttribute("aria-label", state.geom.cfg.aria);
  }

  function showIndex(index) {
    var geom = state.geom;
    if (!geom) return;

    var point = geom.cfg.values[index];
    var cx = geom.xOf(point[0]);
    var cy = geom.yOf(point[1]);
    var hover = svg.querySelector("[data-chart-hover]");
    if (!hover) return;

    var line = hover.querySelector("line");
    var dot = hover.querySelector("circle");
    line.setAttribute("x1", cx);
    line.setAttribute("x2", cx);
    dot.setAttribute("cx", cx);
    dot.setAttribute("cy", cy);
    hover.setAttribute("opacity", "1");

    tooltip.hidden = false;
    tooltip.innerHTML =
      "<strong>" + point[0] + "</strong><span>" +
      decimal(point[1], geom.cfg.digits) + " " + geom.cfg.unitShort +
      "</span>";

    var left = (cx / W) * 100;
    var top = (cy / H) * 100;
    tooltip.style.left = Math.max(7, Math.min(93, left)) + "%";
    if (top < 24) {
      tooltip.style.top = top + 3 + "%";
      tooltip.style.transform = "translate(-50%, 0)";
    } else {
      tooltip.style.top = top - 3 + "%";
      tooltip.style.transform = "translate(-50%, -100%)";
    }

    state.index = index;
    svg.setAttribute(
      "aria-label",
      geom.cfg.aria + " Año " + point[0] + ": " + decimal(point[1], geom.cfg.digits) + " " + geom.cfg.unitShort + "."
    );
  }

  function render(key) {
    var cfg = DATA[key];
    if (!cfg) return;

    state.key = key;
    state.index = cfg.type === "line" ? cfg.values.length - 1 : null;
    state.geom = null;
    hideTooltip();

    tabs.forEach(function (tab) {
      var selected = tab.getAttribute("data-chart-key") === key;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });

    panel.setAttribute("aria-labelledby", "chart-tab-" + key);

    if (cfg.type === "bar") {
      barChart(cfg);
    } else {
      lineChart(cfg);
    }

    note.textContent = cfg.note;
    if (legend) legend.hidden = cfg.type !== "bar";
    renderTable(cfg);
    svg.setAttribute("tabindex", "0");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", cfg.aria);
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      render(tab.getAttribute("data-chart-key"));
    });

    tab.addEventListener("keydown", function (event) {
      var keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
      if (keys.indexOf(event.key) === -1) return;
      event.preventDefault();

      var index = tabs.indexOf(tab);
      if (event.key === "ArrowLeft") index = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "ArrowRight") index = (index + 1) % tabs.length;
      if (event.key === "Home") index = 0;
      if (event.key === "End") index = tabs.length - 1;

      tabs[index].focus();
      tabs[index].click();
    });
  });

  svg.addEventListener("pointermove", function (event) {
    var geom = state.geom;
    if (!geom) return;

    var rect = svg.getBoundingClientRect();
    var px = ((event.clientX - rect.left) / rect.width) * W;
    var py = ((event.clientY - rect.top) / rect.height) * H;

    if (px < M.left || px > W - M.right || py < M.top || py > H - M.bottom) {
      hideTooltip();
      return;
    }

    var year = geom.xmin + ((px - M.left) / geom.plotW) * (geom.xmax - geom.xmin);
    var best = 0;
    var bestDiff = Infinity;

    geom.cfg.values.forEach(function (point, index) {
      var diff = Math.abs(point[0] - year);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = index;
      }
    });

    showIndex(best);
  });

  svg.addEventListener("pointerleave", hideTooltip);
  svg.addEventListener("blur", hideTooltip);

  svg.addEventListener("focus", function () {
    if (state.geom) showIndex(state.geom.cfg.values.length - 1);
  });

  svg.addEventListener("keydown", function (event) {
    var geom = state.geom;
    if (!geom) return;

    var keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (keys.indexOf(event.key) === -1) return;
    event.preventDefault();

    var index = state.index;
    if (index === null) index = geom.cfg.values.length - 1;
    if (event.key === "ArrowLeft") index = Math.max(0, index - 1);
    if (event.key === "ArrowRight") index = Math.min(geom.cfg.values.length - 1, index + 1);
    if (event.key === "Home") index = 0;
    if (event.key === "End") index = geom.cfg.values.length - 1;

    showIndex(index);
  });

  render("gdp");
})();
