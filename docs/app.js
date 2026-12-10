"use strict";

const townDirectory = [
  ["inuyama", "犬山市"], ["fuso", "扶桑町"], ["konan", "江南市"], ["nisshin", "日進市"],
  ["kanie", "蟹江町"], ["tokai", "東海市"], ["chita", "知多市"],
];
const requestedTown = new URLSearchParams(location.search).get("city");
const addedTowns = globalThis.townProfiles ?? {};
const townKey = townDirectory.some(([id]) => id === requestedTown) && Object.hasOwn(addedTowns, requestedTown)
  ? requestedTown : "inuyama";
const inuyama = townKey === "inuyama";
const profile = inuyama ? { name: "犬山市", sources, datasets, peers, policies } : addedTowns[townKey];
document.documentElement.dataset.town = townKey;

const numberFormatters = new Map();
const axisFormatter = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 2 });
const datasetSelect = document.querySelector("#dataset-select");
const chartContent = document.querySelector("#chart-content");
const chartInsight = document.querySelector("#chart-insight");
const chartStatus = document.querySelector("#chart-status");
const primaryColor = getComputedStyle(document.documentElement).getPropertyValue("--key").trim();
const seriesColors = [primaryColor, "#976000", "#00726b"];
const seriesPatterns = ["none", "8 5", "2 5"];
let selectedDataset = profile.datasets[0];
let chartObserver;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function formatNumber(value, digits = 0) {
  if (!numberFormatters.has(digits)) {
    numberFormatters.set(digits, new Intl.NumberFormat("ja-JP", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }));
  }
  return numberFormatters.get(digits).format(value);
}

function formatValue(value, dataset) {
  return value == null ? "—" : formatNumber(value, dataset.digits) + dataset.unit;
}

function sourceLink(id, includePublisher = false) {
  const [, title, publisher, url] = profile.sources[id];
  const link = element("a", "", includePublisher ? publisher + "｜" + title : title);
  link.href = url;
  return link;
}

function sourceLinks(ids) {
  const links = element("p", "source-links");
  links.append(element("span", "", "出典"), ...ids.map((id) => sourceLink(id, true)));
  return links;
}

function makeTable(captionText, columns, rows, className = "") {
  const table = element("table", className);
  const caption = element("caption", "", captionText);
  const header = table.createTHead().insertRow();
  columns.forEach(([label, numeric]) => {
    const cell = element("th", numeric ? "numeric" : "", label);
    cell.scope = "col";
    header.append(cell);
  });
  const body = table.createTBody();
  rows.forEach((values) => {
    const row = body.insertRow();
    values.forEach((value, index) => {
      const cell = element(index === 0 ? "th" : "td", columns[index][1] ? "numeric" : "");
      if (index === 0) cell.scope = "row";
      cell.append(value);
      row.append(cell);
    });
  });
  table.prepend(caption);
  return table;
}

function makeScrollable(table, accessibleName) {
  const wrapper = element("div", "table-scroll");
  wrapper.tabIndex = 0;
  wrapper.setAttribute("role", "region");
  wrapper.setAttribute("aria-label", accessibleName);
  wrapper.append(table);
  return wrapper;
}

function datasetRows(dataset, raw = false) {
  return dataset.labels.map((label, index) => [
    String(label),
    ...dataset.series.map(({ values }) => raw ? values[index] ?? "" : formatValue(values[index], dataset)),
  ]);
}

function downloadCsv(dataset) {
  const header = [dataset.column, ...dataset.series.map(({ name }) => name + "（" + dataset.unit + "）"), "出典URL"];
  const urls = dataset.refs.map((id) => profile.sources[id][3]).join(" | ");
  const rows = [header, ...datasetRows(dataset, true).map((row) => [...row, urls])];
  const escapeCsv = (value) => '"' + String(value).replaceAll('"', '""') + '"';
  const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\r\n");
  const objectUrl = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
  const link = element("a");
  link.href = objectUrl;
  link.download = townKey + "-" + dataset.id + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

function svgNode(tag, attributes, label) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  if (label !== undefined) node.textContent = label;
  return node;
}

function linePattern(dataset, seriesIndex) {
  const series = dataset.series[seriesIndex];
  const hasProjection = dataset.series.some((item) => item.pattern);
  return hasProjection ? series.pattern || "none" : seriesPatterns[seriesIndex];
}

function showPlot(dataset, host, detail) {
  const width = Math.round(host.clientWidth);
  if (width < 200) return;
  const height = width < 460 ? 218 : 243;
  const left = width < 460 ? 42 : 55;
  const right = width - 18;
  const top = 23;
  const bottom = height - 27;
  const span = right - left;
  const [min, max] = dataset.range;
  const isBar = dataset.kind === "bar";
  const slot = span / dataset.labels.length;
  const y = (value) => top + (max - value) * (bottom - top) / (max - min);
  const barOrigin = y(Math.max(min, Math.min(0, max)));
  const x = (index) => isBar ? left + (index + .5) * slot : left + 9 + index * (span - 18) / (dataset.labels.length - 1);
  const svg = svgNode("svg", {
    class: "plot", viewBox: "0 0 " + width + " " + height,
    role: "group", "aria-label": dataset.title + "のグラフ、下に数値表があります",
  });
  svg.append(svgNode("text", { x: 0, y: 13 }, dataset.axisUnit || dataset.unit));
  for (let tick = min; tick <= max; tick += dataset.step) {
    const at = y(tick);
    const tickValue = tick / (dataset.factor || 1);
    svg.append(
      svgNode("line", { x1: left, x2: right, y1: at, y2: at, stroke: tick === 0 ? "#657b9d" : "#d8e3f2" }),
      svgNode("text", { x: left - 8, y: at + 4, "text-anchor": "end" }, axisFormatter.format(tickValue))
    );
  }
  const labelSpacing = isBar ? slot : span / (dataset.labels.length - 1);
  const labelInterval = labelSpacing < 53 ? Math.ceil(53 / labelSpacing) : 1;
  dataset.labels.forEach((label, index) => {
    const last = dataset.labels.length - 1;
    const shouldShow = isBar || index === last || (index % labelInterval === 0 && index <= last - labelInterval);
    const axisLabel = dataset.axisLabels?.[index] ?? (isBar && labelSpacing < 46 ? String(label).replace(/[市町]$/u, "") : String(label));
    if (shouldShow) svg.append(svgNode("text", {
      x: x(index), y: height - 6, "text-anchor": "middle",
    }, axisLabel));
  });
  const points = [];
  const barWidth = Math.min(58, slot * .68 / dataset.series.length);
  dataset.series.forEach((series, seriesIndex) => {
    const color = seriesColors[seriesIndex];
    if (!isBar) {
      let path = "";
      let previous = false;
      series.values.forEach((value, index) => {
        if (value != null) path += (previous ? " L" : " M") + x(index) + "," + y(value);
        previous = value != null;
      });
      svg.append(svgNode("path", {
        d: path, fill: "none", stroke: color, "stroke-width": 3,
        "stroke-linejoin": "round", "stroke-linecap": "round",
        "stroke-dasharray": linePattern(dataset, seriesIndex),
      }));
    }
    series.values.forEach((value, index) => {
      if (value == null) return;
      const label = dataset.labels[index] + "　" + series.name + " " + formatValue(value, dataset);
      const point = svgNode("g", { class: "data-point", tabindex: 0, role: "img", "aria-label": label });
      point.append(svgNode("title", {}, label));
      if (isBar) {
        const barX = x(index) + (seriesIndex - (dataset.series.length - 1) / 2) * barWidth;
        const end = y(value);
        point.append(svgNode("rect", {
          class: "point", x: barX - barWidth / 2 + 2, y: Math.min(barOrigin, end),
          width: barWidth - 4, height: Math.max(1, Math.abs(end - barOrigin)), rx: 3, fill: color,
        }));
      } else {
        point.append(svgNode("circle", { cx: x(index), cy: y(value), r: 9, fill: "transparent" }));
        point.append(svgNode("circle", {
          class: "point", cx: x(index), cy: y(value), r: 4.1, fill: color, stroke: "white", "stroke-width": 1.5,
        }));
      }
      const reveal = () => { detail.textContent = label; };
      point.addEventListener("focus", reveal);
      point.addEventListener("pointerenter", reveal);
      point.addEventListener("click", reveal);
      points.push(point);
    });
  });
  svg.append(...points);
  const firstSeries = dataset.series[0];
  const lastIndex = firstSeries.values.findLastIndex((value) => value != null);
  if (!isBar && dataset.series.length === 1) {
    const value = firstSeries.values[lastIndex];
    const text = formatValue(value, dataset);
    const labelWidth = text.length * 9 + 10;
    const labelX = Math.max(left, Math.min(x(lastIndex) - labelWidth / 2, right - labelWidth));
    const labelY = Math.max(3, y(value) - 33);
    svg.append(
      svgNode("rect", { class: "value-pill", x: labelX, y: labelY, width: labelWidth, height: 22, rx: 4, "aria-hidden": "true" }),
      svgNode("text", { class: "value-label", x: labelX + labelWidth / 2, y: labelY + 15, "text-anchor": "middle", "aria-hidden": "true" }, text)
    );
  }
  if (isBar && dataset.series.length === 1 && dataset.labels.length <= 5) {
    firstSeries.values.forEach((value, index) => {
      svg.append(svgNode("text", {
        class: "value-label", x: x(index), y: y(value) - 6, "text-anchor": "middle", "aria-hidden": "true",
      }, formatNumber(value, dataset.digits)));
    });
  }
  host.replaceChildren(svg);
}

function mountDatasetChart(dataset, content, titleId, headingTag = "h3") {
  const title = element(headingTag, "chart-title", dataset.title);
  title.id = titleId;
  const period = element("p", "chart-period", dataset.period);
  const legend = element("ul", "legend");
  dataset.series.forEach((series, index) => {
    const item = element("li");
    const marker = element("span", dataset.kind === "bar" ? "legend-dot" : "legend-symbol");
    marker.style.setProperty("--series", seriesColors[index]);
    const pattern = linePattern(dataset, index);
    if (dataset.kind !== "bar" && pattern !== "none") marker.style.borderTopStyle = pattern.startsWith("2") ? "dotted" : "dashed";
    marker.setAttribute("aria-hidden", "true");
    const position = dataset.kind === "bar" && dataset.series.length === 2 ? ["（左）", "（右）"][index] : "";
    item.append(marker, series.name + position);
    legend.append(item);
  });
  const plot = element("div", "plot-host");
  const current = dataset.series[0];
  const last = current.values.findLastIndex((value) => value != null);
  const highlight = element("p", "chart-highlight", dataset.labels[last] + "　" + current.name + " " + formatValue(current.values[last], dataset));
  const note = element("p", "figure-note", dataset.note);
  const details = element("details", "disclosure");
  const table = makeTable(
    dataset.period,
    [[dataset.column, false], ...dataset.series.map(({ name }) => [name, true])],
    datasetRows(dataset)
  );
  details.append(element("summary", "", "数値表を見る"), makeScrollable(table, dataset.title + "の数値表"));
  const csvButton = element("button", "button download", "CSVをダウンロード");
  csvButton.type = "button";
  csvButton.addEventListener("click", () => downloadCsv(dataset));
  const tools = element("div", "chart-tools");
  tools.append(details, csvButton);
  content.replaceChildren(title, period, legend, plot, highlight, note, sourceLinks(dataset.refs), tools);
  showPlot(dataset, plot, highlight);
  const observer = new ResizeObserver((entries) => {
    if (!entries[0].contentRect.width) return;
    const expectedWidth = Math.round(entries[0].contentRect.width);
    if (Number(plot.firstElementChild?.viewBox.baseVal.width) !== expectedWidth) showPlot(dataset, plot, highlight);
  });
  observer.observe(plot);
  return observer;
}

function renderDataset(dataset) {
  selectedDataset = dataset;
  datasetSelect.value = dataset.id;
  chartObserver?.disconnect();
  chartObserver = mountDatasetChart(dataset, chartContent, "chart-title");
  chartInsight.replaceChildren(element("p", "insight-value", dataset.callout), element("p", "", dataset.insight));
  document.querySelector("#insight-link").href = "#" + dataset.policy;
}

function initializeDatasets() {
  for (const group of new Set(profile.datasets.map(({ group }) => group))) {
    const options = element("optgroup");
    options.label = group;
    for (const dataset of profile.datasets.filter((item) => item.group === group)) {
      const option = element("option", "", dataset.title);
      option.value = dataset.id;
      options.append(option);
    }
    datasetSelect.append(options);
  }
  const selectDataset = (id) => {
    const dataset = profile.datasets.find((item) => item.id === id);
    if (dataset && dataset !== selectedDataset) {
      renderDataset(dataset);
      chartStatus.textContent = dataset.title + "を表示しました。";
    }
  };
  datasetSelect.addEventListener("change", () => selectDataset(datasetSelect.value));
  document.querySelectorAll("[data-dataset]").forEach((link) => {
    link.addEventListener("click", () => selectDataset(link.dataset.dataset));
  });
  renderDataset(selectedDataset);
}

const peerContent = document.querySelector("#peer-content");
const peerStatus = document.querySelector("#peer-status");
const peerButtons = [...document.querySelectorAll("#peer-filter button")];
const sortedPeers = profile.peers.map(([name, prefecture, earlier, later]) => ({
  name, prefecture, earlier, later, rate: (later - earlier) / earlier * 100,
})).sort((a, b) => a.rate - b.rate);
const minimumRate = Math.min(-.5, sortedPeers[0].rate);
const maximumRate = Math.max(.5, sortedPeers.at(-1).rate);
const rateSpan = maximumRate - minimumRate;
const zero = -minimumRate * 100 / rateSpan;

function rateText(rate) {
  const sign = rate < 0 ? "−" : rate > 0 ? "＋" : "";
  const magnitude = Math.abs(rate);
  return sign + formatNumber(magnitude, magnitude && magnitude < .005 ? 3 : 2) + "％";
}

function renderPeers(filter) {
  const visible = sortedPeers.filter(({ name, prefecture }) => filter === "all" || filter === prefecture || name === profile.name);
  const rows = visible.map(({ name, prefecture, earlier, later, rate }) => {
    const visual = element("div", "rate-visual");
    const track = element("span", "rate-track");
    track.setAttribute("aria-hidden", "true");
    track.style.setProperty("--zero", zero + "%");
    const extent = Math.abs(rate) * 100 / rateSpan;
    const bar = element("span", rate > 0 ? "rate-bar positive" : "rate-bar");
    bar.style.width = extent + "%";
    bar.style.left = (rate < 0 ? zero - extent : zero) + "%";
    track.append(bar);
    visual.append(track, element("strong", "", rateText(rate)));
    return [name, prefecture, formatNumber(earlier), formatNumber(later), visual];
  });
  const table = makeTable(profile.name + "と周辺自治体の人口（単位 人）", [
    ["自治体", false], ["所在", false], ["2020年", true], ["2025年", true], ["増減率", false],
  ], rows, "peer-table");
  const homeRow = visible.findIndex(({ name }) => name === profile.name);
  table.tBodies[0].rows[homeRow].className = "peer-home";
  [...table.tBodies[0].rows].forEach((row) => { row.cells[4].className = "peer-rate"; });
  const hint = element("p", "figure-note mobile-table-note", "表は横にスクロールできます。");
  peerContent.replaceChildren(hint, makeScrollable(table, "近隣自治体の人口比較表"));
  peerStatus.textContent = visible.length + "市町を表示しています。";
}

function initializePeers() {
  if (new Set(profile.peers.map((peer) => peer[1])).size === 1) {
    document.querySelector("#peer-filter").hidden = true;
  }
  peerButtons.forEach((button) => {
    button.addEventListener("click", () => {
      for (const other of peerButtons) other.setAttribute("aria-pressed", String(other === button));
      renderPeers(button.dataset.filter);
    });
  });
  renderPeers("all");
}

function renderPolicyCard(policy, headingLevel = 3) {
  const card = element("article", "policy-card panel");
  card.id = policy.id;
  for (const id of policy.aliases ?? []) {
    const anchor = element("div", "policy-anchor");
    anchor.id = id;
    card.append(anchor);
  }
  const heading = element("h" + headingLevel, "policy-card-title", policy.title);
  const subheading = "h" + (headingLevel + 1);
  heading.id = policy.id + "-title";
  card.setAttribute("aria-labelledby", heading.id);
  const details = element("details", "disclosure");
  const extra = element("div");
  extra.append(
    element(subheading, "policy-card-label", "試行の進め方"),
    element("p", "", policy.trial),
    element(subheading, "policy-card-label", "効果を測る指標"),
    element("p", "", policy.measure),
    element(subheading, "policy-card-label", "検証時の留意点"),
    element("p", "", policy.caveat)
  );
  details.append(element("summary", "", "試行方法と検証指標"), extra);
  if (policy.category) card.append(element("span", "policy-tag", policy.category));
  card.append(
    heading,
    element(subheading, "policy-card-label", "公的資料から見える課題"),
    element("p", "", policy.evidence),
    element(subheading, "policy-card-label", policy.topic === "major" ? "解決策" : "政策案"),
    element("p", "", policy.action)
  );
  if (policy.rationale) {
    card.append(element(subheading, "policy-card-label", "経済学から見た狙い"), element("p", "", policy.rationale));
  }
  if (policy.precedent) {
    card.append(element(subheading, "policy-card-label", "先行事例"), element("p", "", policy.precedent));
  }
  card.append(details, sourceLinks(policy.refs));
  return card;
}

function renderPolicies() {
  const regularPolicies = profile.policies.filter((policy) => policy.topic !== "major");
  document.querySelector("#policy-content").replaceChildren(...regularPolicies.map((policy) => renderPolicyCard(policy, inuyama ? 4 : 3)));
  if (!inuyama) return;

  const majorPolicies = profile.policies.filter((policy) => policy.topic === "major");
  document.querySelector("#major-issue-links").replaceChildren(...majorPolicies.map(({ id, title }) => {
    const link = element("a", "", title);
    link.href = "#" + id;
    const item = element("li");
    item.append(link);
    return item;
  }));
  document.querySelector("#major-issue-content").replaceChildren(...majorPolicies.map((policy) => renderPolicyCard(policy, 4)));
  document.querySelector("#major-issues").hidden = false;
  document.querySelector("#other-policy-title").hidden = false;
  document.querySelector("#policy-notice").hidden = true;

  const study = document.querySelector("#youth-retention");
  document.querySelector("#youth-rentals").append(study);
  study.hidden = false;
  study.querySelectorAll("[data-study-chart]").forEach((host) => {
    const dataset = profile.datasets.find(({ id }) => id === host.dataset.studyChart);
    mountDatasetChart(dataset, host, "study-" + dataset.id + "-title", "h5");
  });
}

function initializeSources() {
  const search = document.querySelector("#source-search");
  const filter = document.querySelector("#source-filter");
  const form = document.querySelector("#source-form");
  const status = document.querySelector("#source-status");
  const list = document.querySelector("#source-list");
  const entries = Object.entries(profile.sources);
  const normalize = (value) => value.normalize("NFKC").toLocaleLowerCase("ja-JP");
  for (const group of new Set(entries.map(([, [category]]) => category))) {
    const option = element("option", "", group);
    option.value = group;
    filter.append(option);
  }
  function renderSources() {
    const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    const matches = entries.filter(([, [category, title, publisher, , description]]) => {
      const haystack = normalize([category, title, publisher, description].join(" "));
      return (!filter.value || category === filter.value) && words.every((word) => haystack.includes(word));
    });
    const items = matches.map(([id, [category, , publisher, , description]]) => {
      const item = element("li");
      item.append(sourceLink(id), element("p", "resource-meta", publisher + " · " + category + " · " + description));
      return item;
    });
    list.replaceChildren(...items);
    status.textContent = matches.length ? matches.length + "件の資料" : "条件に一致する資料がありません。";
  }
  search.addEventListener("input", renderSources);
  filter.addEventListener("change", renderSources);
  form.addEventListener("submit", (event) => { event.preventDefault(); renderSources(); });
  renderSources();
}

function initializeNavigation() {
  const menu = document.querySelector(".menu-button");
  const nav = document.querySelector("#site-nav");
  const mobile = matchMedia("(max-width: 53rem)");
  const links = [...nav.querySelectorAll("a")];
  const toggle = (expanded) => {
    menu.setAttribute("aria-expanded", String(expanded));
    nav.hidden = mobile.matches && !expanded;
  };
  const updateCurrent = () => {
    const hash = location.hash || "#top";
    const section = document.getElementById(hash.slice(1))?.closest(".section");
    const current = links.find((link) => link.hash === hash)
      || links.find((link) => link.hash === "#" + section?.id)
      || links[0];
    for (const link of links) {
      if (link === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };
  menu.hidden = false;
  toggle(false);
  menu.addEventListener("click", () => toggle(menu.getAttribute("aria-expanded") !== "true"));
  mobile.addEventListener("change", () => toggle(false));
  window.addEventListener("hashchange", updateCurrent);
  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!mobile.matches || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    toggle(false);
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobile.matches && !nav.hidden && !document.querySelector("#town-drawer").open) {
      toggle(false);
      menu.focus();
    }
  });
  updateCurrent();
}

function initializeProfile() {
  const heroVisual = document.querySelector("#hero-visual");
  if (inuyama) {
    heroVisual.append(document.querySelector("#inuyama-photo").content.cloneNode(true));
    const photo = heroVisual.querySelector("img");
    const showFallback = () => {
      photo.classList.add("failed");
      heroVisual.querySelector("figcaption").hidden = true;
    };
    photo.addEventListener("error", showFallback);
    if (photo.complete && !photo.naturalWidth) showFallback();
    return;
  }
  const title = profile.name + "のこれから";
  document.title = title;
  document.querySelector('meta[name="description"]').content = "公的統計と自治体の計画から" + profile.name + "の変化を読み解き、これからの暮らしを支える政策を考える調査サイト。";
  document.querySelector('meta[name="theme-color"]').content = primaryColor;
  for (const selector of ["#hero-title", "#brand-name", "#footer-name"]) document.querySelector(selector).textContent = title;
  document.querySelector("#brand-description").textContent = profile.name + "の統計と政策研究";
  document.querySelector(".hero-label").textContent = "愛知県" + profile.name + "の調査サイト";
  document.querySelector(".hero-lead").textContent = profile.lead;
  document.querySelector("#footer-description").textContent = profile.name + "についての独立した調査ページです。";
  document.querySelector("#statistics-title").textContent = "データで見る" + profile.name;
  document.querySelector("#statistics .section-heading p").textContent = "テーマごとに、" + profile.name + "の長期的な変化と直近の動きを確認できます。";
  document.querySelector("#statistics noscript")?.remove();
  document.querySelector("#comparison-description").textContent = profile.peerNote;
  document.querySelector("#comparison .comparison-panel > .figure-note").textContent = "増減率は2020年人口を分母として計算し、小さい順に掲載。原則小数第2位まで表示し、0.005％未満の変化は小数第3位まで示します。";
  document.querySelector("#peer-sources").replaceWith(sourceLinks(profile.peerRefs));
  const notice = document.querySelector("#policy-notice");
  notice.replaceChildren(
    element("strong", "", profile.priority ? "先に確かめたいこと" : "政策案の位置づけ"),
    element("p", "", (profile.priority ? profile.priority + " " : "") + "以下は公表資料をもとにしたこのサイトの政策案です。")
  );
  const methodology = document.querySelector(".methodology > div");
  const lastNote = methodology.querySelector("p:last-child");
  lastNote.replaceChildren(element("strong", "", "継続調査"), "　政策案の判断に追加で必要な調査は、各カードの「試行方法と検証指標」に掲載しています。");

  const overview = document.querySelector(".overview");
  overview.setAttribute("aria-label", profile.name + "の主な指標");
  const icons = ["people-icon", "age-icon", "finance-icon"];
  const cards = profile.metrics.map((metric, index) => {
    const card = element("article", "metric");
    const label = element("p", "metric-label");
    const symbol = element("span", "metric-icon " + icons[index]);
    symbol.setAttribute("aria-hidden", "true");
    label.append(symbol, metric.label);
    const value = element("p", "metric-value", typeof metric.value === "number" ? formatNumber(metric.value, String(metric.value).split(".")[1]?.length) : metric.value);
    value.append(element("span", "", metric.unit));
    const link = element("a", "", "数値と出典を見る");
    link.href = "#statistics";
    link.setAttribute("aria-label", metric.label + "の数値と出典を見る");
    link.dataset.dataset = metric.dataset;
    card.append(label, value, element("p", "metric-context", metric.context), link);
    return card;
  });
  overview.replaceChildren(...cards);

  const snapshot = element("section", "hero-snapshot");
  const list = element("dl", "snapshot-list");
  const displayed = [profile.peers.find(([name]) => name === profile.name),
    ...profile.peers.filter(([name]) => name !== profile.name).slice(0, 2)];
  for (const [name, , earlier, later] of displayed) {
    const row = element("div");
    const value = element("dd");
    value.append(element("small", "", "2020年比"), rateText((later - earlier) * 100 / earlier));
    row.append(element("dt", "", name), value);
    list.append(row);
  }
  const compare = element("a", "", "すべての比較対象と出典を見る");
  compare.href = "#comparison";
  snapshot.append(element("h2", "", "人口の5年間の変化"), element("p", "snapshot-period", "2020年・2025年 国勢調査"), list, compare);
  heroVisual.append(snapshot);
}

function initializeTownDrawer() {
  const openButton = document.querySelector(".town-switch");
  const drawer = document.querySelector("#town-drawer");
  const closeButton = document.querySelector(".drawer-close");
  const items = townDirectory.map(([id, name]) => {
    const item = element("li");
    const link = element("a", "town-link");
    link.href = "?city=" + id;
    const swatch = element("span", "town-color");
    swatch.dataset.town = id;
    swatch.setAttribute("aria-hidden", "true");
    link.append(swatch, element("span", "", name));
    if (id === townKey) {
      link.setAttribute("aria-current", "page");
      link.append(element("span", "town-current", "表示中"));
      link.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        drawer.close();
      });
    }
    item.append(link);
    return item;
  });
  document.querySelector("#town-list").replaceChildren(...items);
  openButton.hidden = false;
  openButton.addEventListener("click", () => {
    drawer.showModal();
    openButton.setAttribute("aria-expanded", "true");
  });
  closeButton.addEventListener("click", () => drawer.close());
  drawer.addEventListener("close", () => {
    openButton.setAttribute("aria-expanded", "false");
    openButton.focus();
  });
  drawer.addEventListener("click", (event) => {
    const { left, right, top, bottom } = drawer.getBoundingClientRect();
    if (event.target === drawer && (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom)) drawer.close();
  });
}

initializeProfile();
initializeDatasets();
initializePeers();
renderPolicies();
initializeSources();
initializeNavigation();
initializeTownDrawer();
