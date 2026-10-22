/* ------------------------------ 1. Helpers ------------------------------ */

const getElement = (id) => document.getElementById(id);

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

function createSvgElement(tagName, attributes, parentElement) {
  const element = document.createElementNS(SVG_NAMESPACE, tagName);
  for (const attributeName in attributes) {
    element.setAttribute(attributeName, attributes[attributeName]);
  }
  parentElement.appendChild(element);
  return element;
}

function escapeHtml(text = "") {
  const replacements = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text).replace(/[&<>"']/g, (character) => replacements[character]);
}

function renderTags(items) {
  return items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("");
}


/* ------------------------------ 2. Content ------------------------------ */

const { owner, laptopScreenImage, socialLinks, skillGroups, experience, projects, reviews } = portfolioData;
const education = portfolioData.education || { degrees: [], courses: [] };
const hasEducation = (education.degrees || []).length + (education.courses || []).length + (education.certificates || []).length > 0;

document.title = `${owner.fullName} | ${owner.jobTitle}`;

function findSocialLink(name) {
  return socialLinks.find((link) => link.name.toLowerCase() === name.toLowerCase());
}

function renderLinkCards() {
  const socialNames = ["linkedin", "github", "x"];
  const isSocialLink = (link) => socialNames.includes(link.name.toLowerCase());

  const bigCards = socialLinks
    .filter((link) => !isSocialLink(link))
    .map(
      (link) => `
      <a class="link-card" href="${escapeHtml(link.url)}" target="_blank" rel="noopener">
        <h3>${escapeHtml(link.name)}</h3>
        <p>${escapeHtml(link.handle)}</p>
      </a>`
    )
    .join("");

  const socialTiles = socialLinks
    .filter(isSocialLink)
    .map(
      (link) => `
      <a class="social-tile" href="${escapeHtml(link.url)}" target="_blank" rel="noopener"
         title="${escapeHtml(link.handle)}" aria-label="${escapeHtml(link.name)}">
        <span class="social-tile-name">${escapeHtml(link.name)}</span>
      </a>`
    )
    .join("");

  const socialsBlock = socialTiles
    ? `<h4 class="socials-heading">Socials</h4><div class="social-tiles">${socialTiles}</div>`
    : "";

  return `<div class="contact-grid">${bigCards}</div>${socialsBlock}`;
}

function renderSingleProject(project) {
  const initial = escapeHtml((project.name || "?").charAt(0).toUpperCase());
  const image = project.image
    ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.name)} preview" loading="lazy" onerror="this.remove()" />`
    : "";
  const clientBadge = project.isClientProject ? `<span class="client-badge">Client project</span>` : "";
  const clientLine = project.isClientProject
    ? `<div class="client-line">Client: <b>${escapeHtml(project.clientName || "Private client")}</b></div>`
    : "";
  const tagline = project.tagline ? `<div class="project-tagline">${escapeHtml(project.tagline)}</div>` : "";
  const buttons = [
    ["Live", project.liveUrl, "btn-live"],
    ["Code", project.codeUrl, ""],
  ]
    .filter(([, url]) => url)
    .map(([label, url, extraClass]) => `<a class="${extraClass}" href="${escapeHtml(url)}" target="_blank" rel="noopener">${label}</a>`)
    .join("");

  return `
    <div class="project-card">
      <div class="project-media"><span class="project-initial">${initial}</span>${image}${clientBadge}</div>
      <div class="project-body">
        <h3>${escapeHtml(project.name)}</h3>
        ${tagline}
        ${clientLine}
        <p>${escapeHtml(project.summary)}</p>
        <div>${renderTags(project.technologies)}</div>
        <div class="card-links">${buttons}</div>
      </div>
    </div>`;
}

function renderProjectCards() {
  const personalProjects = projects.filter((project) => !project.isClientProject);
  const clientProjects = projects.filter((project) => project.isClientProject);

  const makeGrid = (list, emptyMessage) =>
    list.length
      ? `<div class="project-grid">${list.map(renderSingleProject).join("")}</div>`
      : `<p class="empty-note">${emptyMessage}</p>`;

  const hasClientProjects = clientProjects.length > 0;
  const tabButtonsHtml = hasClientProjects
    ? `<button class="project-tab active" data-tab="personal">Personal Projects <span>${personalProjects.length}</span></button>
       <button class="project-tab" data-tab="client">Client Projects <span>${clientProjects.length}</span></button>`
    : "";
  const clientPanelHtml = hasClientProjects
    ? `<div class="project-panel" data-panel="client" hidden>${makeGrid(clientProjects, "Client projects coming soon.")}</div>`
    : "";

  return `
    <div class="project-tabs"${hasClientProjects ? "" : " hidden"}>${tabButtonsHtml}</div>
    <div class="project-panel" data-panel="personal">${makeGrid(personalProjects, "Personal projects coming soon.")}</div>
    ${clientPanelHtml}`;
}

function renderEducationCards() {
  const makeCourseCard = (item, extraClass = "") => {
    const period = item.period ? `<span class="edu-period">${escapeHtml(item.period)}</span>` : "";
    const place = item.place ? `<div class="edu-place">${escapeHtml(item.place)}</div>` : "";
    const about = item.about ? `<p>${escapeHtml(item.about)}</p>` : "";
    const tags = item.tags && item.tags.length ? `<div class="edu-tags">${renderTags(item.tags)}</div>` : "";
    return `<div class="edu-card ${extraClass}">
      <div class="edu-top"><h3>${escapeHtml(item.title)}</h3>${period}</div>
      ${place}${about}${tags}
    </div>`;
  };

  const makeCertificateCard = (item) => {
    const issuedBy = item.issuedBy ? `<div class="cert-detail">${escapeHtml(item.issuedBy)}</div>` : "";
    const date = item.date ? `<div class="cert-detail cert-date">${escapeHtml(item.date)}</div>` : "";
    return `<div class="cert-card" role="button" tabindex="0" data-certificate-image="${escapeHtml(item.image)}" data-certificate-title="${escapeHtml(item.title)}">
      <div class="cert-picture"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)} certificate" loading="lazy" onerror="this.parentElement.classList.add('missing')" /></div>
      <h3>${escapeHtml(item.title)}</h3>${issuedBy}${date}
    </div>`;
  };

  const makeGroup = (heading, list = [], makeCard) =>
    list.length ? `<h4 class="edu-heading">${heading}</h4><div class="edu-list">${list.map(makeCard).join("")}</div>` : "";

  return makeGroup("Education", education.degrees, (item) => makeCourseCard(item, "edu-card-wide"))
    + makeGroup("Courses", education.courses, makeCourseCard)
    + makeGroup("Certificates", education.certificates, makeCertificateCard);
}

function renderReviewCards() {
  const cards = reviews
    .map((review) => {
      const stars = review.rating ? `<div class="review-stars">${"★".repeat(review.rating)}</div>` : "";
      const whoIsIt = [review.clientName, review.clientRole, review.projectName].filter(Boolean).map(escapeHtml).join(" &middot; ");
      return `
      <figure class="review-card">
        ${stars}
        <blockquote>&ldquo;${escapeHtml(review.reviewText)}&rdquo;</blockquote>
        <figcaption>${whoIsIt}</figcaption>
      </figure>`;
    })
    .join("");
  return `<div class="review-grid">${cards}</div>`;
}

function buildInfoSections() {
  const linkedIn = findSocialLink("LinkedIn");
  const xProfile = findSocialLink("X");

  const sections = [
    {
      id: "cpu",
      componentName: "CPU",
      componentType: "Processor",
      title: "Profile",
      photoHtml: owner.photo
        ? `<div class="profile-photo"><img src="${escapeHtml(owner.photo)}" alt="${escapeHtml(owner.fullName)}" onerror="this.parentElement.remove()" /></div>`
        : "",
      introHtml: `<div class="profile-header">
        <dl class="profile-header-text">
          <dt>Name</dt><dd>${escapeHtml(owner.fullName)}</dd>
          <dt>Role</dt><dd>${escapeHtml(owner.jobTitle)}</dd>
        </dl>
      </div>`,
      rows: [
        { label: "Summary", valueHtml: escapeHtml(owner.summary) },
        ...(linkedIn
          ? [{ label: "LinkedIn", valueHtml: `<a style="color:var(--cyan)" href="${escapeHtml(linkedIn.url)}" target="_blank" rel="noopener">${escapeHtml(linkedIn.handle)}</a>` }]
          : []),
        ...(xProfile
          ? [{ label: "X", valueHtml: `<a style="color:var(--cyan)" href="${escapeHtml(xProfile.url)}" target="_blank" rel="noopener">${escapeHtml(xProfile.handle)}</a>` }]
          : []),
      ],
    },
    {
      id: "ram",
      componentName: "RAM",
      componentType: "SODIMM Memory",
      title: "Technical Skills",
      rows: skillGroups.map((group) => ({ label: group.groupName, valueHtml: renderTags(group.skills) })),
    },
    {
      id: "ssd",
      componentName: "SSD",
      componentType: "M.2 Storage",
      title: "Projects",
      rows: [],
      extraHtml: renderProjectCards(),
    },
    {
      id: "gpu",
      componentName: "GPU",
      componentType: "Graphics",
      title: "Experience & Learning",
      rows: [
        { label: "Current", valueHtml: escapeHtml(experience.currentWork) },
        { label: "Learning", valueHtml: escapeHtml(experience.currentlyLearning) },
        { label: "Happy to discuss", valueHtml: escapeHtml(experience.topicsToDiscuss) },
      ],
    },
  ];

  if (hasEducation) {
    sections.push({
      id: "education",
      componentName: "BIOS",
      componentType: "Education",
      title: "Education & Certificates",
      rows: [],
      extraHtml: renderEducationCards(),
    });
  }

  if (reviews.length > 0) {
    sections.push({
      id: "reviews",
      componentName: "CMOS",
      componentType: "Client Reviews",
      title: "What clients say",
      rows: [],
      extraHtml: renderReviewCards(),
    });
  }

  sections.push({
    id: "wifi",
    componentName: "WLAN",
    componentType: "Wireless",
    title: "Contact",
    rows: [],
    extraHtml: renderLinkCards(),
  });

  return sections;
}

const infoSections = buildInfoSections();
let currentSectionIndex = 0;

const getHotspot = (section) => getElement(`hotspot-${section.id}`);

if (!hasEducation) {
  getElement("hotspot-education").style.display = "none";
  getElement("label-education").style.display = "none";
}

if (reviews.length === 0) {
  getElement("hotspot-reviews").style.display = "none";
  getElement("label-reviews").style.display = "none";
}


/* ------------------------------ 3. Laptop ------------------------------ */

getElement("lid-name").textContent = owner.fullName;
getElement("screen-name").textContent = owner.fullName;

let lastClockText = "";
function updateTaskbarClock() {
  const now = new Date();
  const timeText = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const dateText = now.toLocaleDateString([], { year: "numeric", month: "numeric", day: "numeric" });
  if (timeText + dateText === lastClockText) return; // nothing changed, nothing to redraw
  lastClockText = timeText + dateText;
  getElement("clock-time").textContent = timeText;
  getElement("clock-date").textContent = dateText;
}
updateTaskbarClock();
setInterval(updateTaskbarClock, 1000);

if (laptopScreenImage) {
  const screenWallpaper = getElement("screen-wallpaper");
  screenWallpaper.style.backgroundImage = `url("${laptopScreenImage}")`;
  screenWallpaper.style.backgroundSize = "contain";
  screenWallpaper.style.backgroundRepeat = "no-repeat";
  screenWallpaper.style.backgroundPosition = "center";
  screenWallpaper.style.backgroundColor = "#000";
  getElement("screen-text").style.display = "none";
  getElement("desktop").style.display = "none";
}

const keyboardRowLayouts = [
  "esc:1.3 F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 prt ins del _:.35 home end pgup pgdn",
  "` 1 2 3 4 5 6 7 8 9 0 - = bksp:3.3 _:.35 nl / * -",
  "tab:1.8 Q W E R T Y U I O P [ ] \\:2.5 _:.35 7 8 9 +",
  "caps:2.2 A S D F G H J K L ; ' enter:3.1 _:.35 4 5 6 +",
  "shift:2.8 Z X C V B N M , . / shift:3.5 _:.35 1 2 3 ent",
  "ctrl:1.4 fn:1 win:1.2 alt:1.2 space:6.1 alt:1.2 ctrl:1.2 ◂ ▴▾ ▸ _:.35 0:2 . ent",
];

function buildKeyboard() {
  const keyboard = getElement("keyboard");

  const trackpoint = document.createElement("div");
  trackpoint.className = "trackpoint";
  keyboard.appendChild(trackpoint);

  keyboardRowLayouts.forEach((rowLayout, rowIndex) => {
    const row = document.createElement("div");
    row.className = "keyboard-row" + (rowIndex === 0 ? " function-row" : "");

    rowLayout.split(" ").forEach((keyText) => {
      const [label, width] = keyText.split(":");
      const isGap = label.startsWith("_");
      const key = document.createElement("div");
      key.className = "key" + (isGap ? " blank-key" : "");
      key.style.flexGrow = width || 1;
      key.textContent = label === "space" || isGap ? "" : label;
      row.appendChild(key);
    });

    keyboard.appendChild(row);
  });
}

const floatingCodeWords = [
  { text: "<html>", color: "#ff8a4c" },
  { text: '<div class="box">', color: "#ff8a4c" },
  { text: "<body>", color: "#ff8a4c" },
  { text: "<section>", color: "#ff8a4c" },
  { text: "<a href>", color: "#ff8a4c" },
  { text: "<h1>", color: "#ff8a4c" },
  { text: "display: flex;", color: "#4cc9f0" },
  { text: "color: #fff;", color: "#4cc9f0" },
  { text: "margin: 0;", color: "#4cc9f0" },
  { text: "grid-template", color: "#4cc9f0" },
  { text: "@media", color: "#4cc9f0" },
  { text: "border-radius", color: "#4cc9f0" },
  { text: "function", color: "#c792ea" },
  { text: "const", color: "#ff79c6" },
  { text: "let", color: "#ff79c6" },
  { text: "var", color: "#ff79c6" },
  { text: "try", color: "#7ee787" },
  { text: "catch", color: "#7ee787" },
  { text: "return", color: "#ffd866" },
  { text: "async", color: "#ffd866" },
  { text: "await", color: "#ffd866" },
  { text: "class", color: "#c792ea" },
  { text: "import", color: "#c792ea" },
  { text: "if", color: "#7ee787" },
  { text: "else", color: "#7ee787" },
];

function startFloatingCode() {
  const layer = getElement("floating-code-layer");
  const copiesOfEachWord = 2;

  floatingCodeWords.forEach((word) => {
    for (let copy = 0; copy < copiesOfEachWord; copy++) {
      const wordElement = document.createElement("span");
      wordElement.className = "floating-code";
      wordElement.textContent = word.text;
      wordElement.style.cssText = `
        left: ${Math.random() * 92}%;
        color: ${word.color};
        font-size: ${15 + Math.random() * 16}px;
        animation-duration: ${14 + Math.random() * 16}s;
        animation-delay: ${-Math.random() * 20}s;`;
      layer.appendChild(wordElement);
    }
  });
}

buildKeyboard();
startFloatingCode();


/* --------------------------- 4. Motherboard ---------------------------- */

const copperTraces = getElement("copper-traces");
const smallComponents = getElement("small-components");
const powerChokes = getElement("power-chokes");
const capacitors = getElement("capacitors");
const extraComponents = getElement("extra-components");

function drawHorizontalBus(startX, endX, topY, lineCount, spacing) {
  for (let i = 0; i < lineCount; i++) {
    createSvgElement("path", { d: `M${startX} ${topY + i * spacing}H${endX}` }, copperTraces);
  }
}

function drawVerticalBus(leftX, startY, endY, lineCount, spacing, bendAmount) {
  const bendY = (startY + endY) / 2 - Math.abs(bendAmount) / 2;
  for (let i = 0; i < lineCount; i++) {
    const x = leftX + i * spacing;
    createSvgElement("path", { d: `M${x} ${startY}V${bendY}L${x + bendAmount} ${bendY + Math.abs(bendAmount)}V${endY}` }, copperTraces);
  }
}

function drawSmallComponentArray(x, y, columns, rows, width, height, gapX, gapY) {
  for (let column = 0; column < columns; column++) {
    for (let row = 0; row < rows; row++) {
      const partX = x + column * (width + gapX);
      const partY = y + row * (height + gapY);
      createSvgElement("rect", { x: partX, y: partY, width, height, fill: "#16171a", stroke: "#8a8f98", "stroke-width": 0.8 }, smallComponents);
      createSvgElement("rect", { x: partX + width * 0.3, y: partY, width: width * 0.4, height, fill: "#d9dce1" }, smallComponents);
    }
  }
}

function drawPowerChokes() {
  for (let row = 0; row < 4; row++) {
    for (let column = 0; column < 2; column++) {
      const x = 116 + column * 38;
      const y = 100 + row * 54;
      createSvgElement("rect", { x, y, width: 30, height: 38, rx: 3, fill: "#0c0e12", stroke: "#556" }, powerChokes);
      createSvgElement("rect", { x: x + 5, y: y + 6, width: 20, height: 26, fill: "#1d2128" }, powerChokes);
    }
  }
}

function drawCapacitors() {
  for (let i = 0; i < 6; i++) {
    const x = 440 + i * 30;
    createSvgElement("rect", { x, y: 290, width: 24, height: 14, rx: 2, fill: "#b8864a", stroke: "#6b4a22" }, capacitors);
    createSvgElement("rect", { x, y: 294, width: 24, height: 3, fill: "#2a1c0a" }, capacitors);
  }
  for (let i = 0; i < 5; i++) {
    createSvgElement("circle", { cx: 130 + i * 28, cy: 330, r: 10, fill: "url(#capacitor-gradient)" }, capacitors);
  }
  const screwPositions = [[200, 80], [432, 80], [200, 310], [432, 310], [458, 98], [612, 98], [458, 250], [612, 250]];
  screwPositions.forEach(([cx, cy]) => {
    createSvgElement("circle", { cx, cy, r: 9, fill: "#0a0a0a", stroke: "#e08a2b", "stroke-width": 3 }, capacitors);
  });
}

const drawChipPin = (x, y, width, height) =>
  createSvgElement("rect", { x, y, width, height, fill: "#c9ccd2" }, extraComponents);

function drawChipLabel(centerX, baselineY, fontSize, text) {
  createSvgElement(
    "text",
    { x: centerX, y: baselineY, "text-anchor": "middle", "font-size": fontSize, "font-family": "monospace", fill: "#9aa0a8" },
    extraComponents
  ).textContent = text;
}

function drawSoicChip(x, y, width, height, label) {
  for (let i = 0; i < 4; i++) {
    const pinY = y + 4 + (i * (height - 8)) / 4;
    drawChipPin(x - 5, pinY, 6, 3);
    drawChipPin(x + width - 1, pinY, 6, 3);
  }
  createSvgElement("rect", { x, y, width, height, rx: 2, fill: "#17191c", stroke: "#555" }, extraComponents);
  createSvgElement("circle", { cx: x + 6, cy: y + 6, r: 2, fill: "#777" }, extraComponents);
  if (label) drawChipLabel(x + width / 2, y + height / 2 + 3, 7, label);
}

function drawQfpChip(x, y, size, label) {
  for (let i = 0; i < 8; i++) {
    const offset = 4 + (i * (size - 8)) / 8;
    drawChipPin(x - 5, y + offset, 6, 2);
    drawChipPin(x + size - 1, y + offset, 6, 2);
    drawChipPin(x + offset, y - 5, 2, 6);
    drawChipPin(x + offset, y + size - 1, 2, 6);
  }
  createSvgElement("rect", { x, y, width: size, height: size, rx: 2, fill: "#14161a", stroke: "#555" }, extraComponents);
  createSvgElement("circle", { cx: x + 7, cy: y + 7, r: 2.5, fill: "#777" }, extraComponents);
  if (label) drawChipLabel(x + size / 2, y + size / 2 + 3, 8, label);
}

function drawElectrolyticCapacitor(centerX, centerY) {
  createSvgElement("circle", { cx: centerX, cy: centerY, r: 14, fill: "url(#capacitor-gradient)", stroke: "#333" }, extraComponents);
  createSvgElement("path", { d: `M${centerX} ${centerY - 14}A14 14 0 0 1 ${centerX} ${centerY + 14}Z`, fill: "#15171b", opacity: ".75" }, extraComponents);
  createSvgElement("path", { d: `M${centerX - 8} ${centerY}h16M${centerX} ${centerY - 8}v16`, stroke: "#222", "stroke-width": 1.2 }, extraComponents);
}

function drawCrystal(x, y) {
  createSvgElement("rect", { x, y, width: 34, height: 13, rx: 6, fill: "url(#metal-gradient)", stroke: "#666" }, extraComponents);
  createSvgElement("text", { x: x + 17, y: y + 10, "text-anchor": "middle", "font-size": 7, "font-family": "monospace", fill: "#333" }, extraComponents).textContent = "25.0";
}

function drawPinHeader(x, y, columns, rows) {
  createSvgElement("rect", { x, y, width: columns * 11 + 6, height: rows * 11 + 6, fill: "#0b0c0e", stroke: "#666" }, extraComponents);
  for (let column = 0; column < columns; column++) {
    for (let row = 0; row < rows; row++) {
      createSvgElement("rect", { x: x + 4 + column * 11, y: y + 4 + row * 11, width: 6, height: 6, fill: "url(#gold-gradient)" }, extraComponents);
    }
  }
}

function drawExtraComponents() {
  drawSoicChip(100, 452, 40, 30, "FLASH");
  drawQfpChip(100, 505, 56, "EC");
  drawCrystal(176, 470);
  drawCrystal(176, 494);
  drawQfpChip(240, 532, 44, "CODEC");
  drawPinHeader(240, 592, 5, 2);

  for (let i = 0; i < 4; i++) {
    createSvgElement("rect", { x: 440 + i * 34, y: 322, width: 28, height: 26, rx: 3, fill: "#0f1012", stroke: "#444" }, extraComponents);
    drawChipLabel(454 + i * 34, 339, 8, "2R2");
  }

  drawQfpChip(552, 500, 46, "LAN");
  [["#3be07a", 556], ["#ffb02e", 572], ["#3be07a", 588]].forEach(([color, centerX]) => {
    createSvgElement("circle", { cx: centerX, cy: 566, r: 4, fill: color, stroke: "#0a0a0a" }, extraComponents);
    createSvgElement("circle", { cx: centerX, cy: 566, r: 8, fill: color, opacity: ".22" }, extraComponents);
  });

  [610, 644, 678].forEach((centerX) => drawElectrolyticCapacitor(centerX, 606));
  [664, 698].forEach((x) => {
    createSvgElement("rect", { x, y: 704, width: 26, height: 14, rx: 2, fill: "#d9c36a", stroke: "#8a7a2c" }, extraComponents);
  });

  drawSoicChip(540, 320, 34, 24, "TPM");
  drawSoicChip(660, 450, 44, 26, "BIOS");
}

function drawMotherboard() {
  drawHorizontalBus(426, 460, 110, 14, 6);
  drawVerticalBus(480, 252, 368, 16, 6, 24);
  drawVerticalBus(230, 312, 366, 16, 6, -20);
  drawHorizontalBus(736, 790, 120, 6, 6);
  drawVerticalBus(100, 430, 600, 12, 6, 16);
  drawHorizontalBus(540, 612, 420, 8, 5);

  drawSmallComponentArray(430, 98, 2, 13, 9, 5, 3, 4);
  drawSmallComponentArray(470, 262, 9, 2, 9, 5, 5, 5);
  drawSmallComponentArray(240, 318, 10, 2, 9, 5, 5, 5);
  drawSmallComponentArray(110, 276, 6, 2, 10, 5, 5, 5);
  drawSmallComponentArray(560, 262, 6, 2, 9, 5, 5, 5);

  drawPowerChokes();
  drawCapacitors();
  drawExtraComponents();
}

drawMotherboard();


/* ------------------------ 5. Open / close animation ------------------------ */

const introScreen = getElement("intro");
const motherboardScreen = getElement("board");
const openLaptopButton = getElement("open-laptop-button");
const laptopStage = document.querySelector(".stage");

(function buildDeckBoard() {
  const deckBoardPanel = document.createElement("div");
  deckBoardPanel.id = "deck-board";
  getElement("keyboard").before(deckBoardPanel);

  const deckSvg = createSvgElement("svg", { viewBox: "0 0 1000 372", preserveAspectRatio: "xMidYMid slice" }, deckBoardPanel);
  const drawShape = (tagName, attributes) => createSvgElement(tagName, attributes, deckSvg);

  const gradientDefinitions = createSvgElement("defs", {}, deckSvg);

  const capacitorGradient = createSvgElement("radialGradient", { id: "dk-capacitor-gradient", cx: ".35", cy: ".35" }, gradientDefinitions);
  [["0", "#d8dde4"], [".6", "#5b6572"], ["1", "#20252c"]].forEach(([offset, color]) =>
    createSvgElement("stop", { offset, "stop-color": color }, capacitorGradient));

  const goldGradient = createSvgElement("linearGradient", { id: "dk-gold-gradient", x1: "0", y1: "0", x2: "0", y2: "1" }, gradientDefinitions);
  [["0", "#ffe08a"], ["1", "#b8862b"]].forEach(([offset, color]) =>
    createSvgElement("stop", { offset, "stop-color": color }, goldGradient));

  const metalGradient = createSvgElement("linearGradient", { id: "dk-metal-gradient", x1: "0", y1: "0", x2: "1", y2: "1" }, gradientDefinitions);
  [["0", "#f4f6f9"], [".5", "#a9b2be"], ["1", "#e2e6ec"]].forEach(([offset, color]) =>
    createSvgElement("stop", { offset, "stop-color": color }, metalGradient));

  const copperTraceGroup = drawShape("g", { stroke: "#7cc8ff", "stroke-opacity": ".5", fill: "none", "stroke-width": "1.6" });
  const drawCopperTrace = (pathData) => createSvgElement("path", { d: pathData }, copperTraceGroup);

  for (let line = 0; line < 12; line++) drawCopperTrace(`M500 ${125 + line * 6}H560`);
  for (let line = 0; line < 16; line++) {
    const x = 380 + line * 6;
    drawCopperTrace(`M${x} 235V275L${x - 20} 295V372`);
  }
  for (let line = 0; line < 14; line++) {
    const x = 570 + line * 5;
    drawCopperTrace(`M${x} 205V255L${x + 24} 280V372`);
  }
  for (let line = 0; line < 8; line++) drawCopperTrace(`M40 ${130 + line * 6}H360`);
  for (let line = 0; line < 6; line++) drawCopperTrace(`M650 ${140 + line * 6}H820`);
  for (let line = 0; line < 10; line++) drawCopperTrace(`M60 ${180 + line * 6}H300V372`);

  function drawSmallComponentGrid(x, y, columns, rows, width, height, gapX, gapY) {
    for (let column = 0; column < columns; column++) {
      for (let row = 0; row < rows; row++) {
        const partX = x + column * (width + gapX);
        const partY = y + row * (height + gapY);
        drawShape("rect", { x: partX, y: partY, width, height, fill: "#16171a", stroke: "#8a8f98", "stroke-width": 0.8 });
        drawShape("rect", { x: partX + width * 0.3, y: partY, width: width * 0.4, height, fill: "#d9dce1" });
      }
    }
  }

  const drawChipPin = (x, y, width, height) => drawShape("rect", { x, y, width, height, fill: "#c9ccd2" });

  const drawChipLabel = (centerX, baselineY, fontSize, text) => {
    drawShape("text", { x: centerX, y: baselineY, "text-anchor": "middle", "font-size": fontSize, "font-family": "monospace", fill: "#9aa0a8" }).textContent = text;
  };

  function drawSoicChip(x, y, width, height, label) {
    for (let i = 0; i < 4; i++) {
      const pinY = y + 4 + (i * (height - 8)) / 4;
      drawChipPin(x - 5, pinY, 6, 3);
      drawChipPin(x + width - 1, pinY, 6, 3);
    }
    drawShape("rect", { x, y, width, height, rx: 2, fill: "#17191c", stroke: "#555" });
    drawShape("circle", { cx: x + 6, cy: y + 6, r: 2, fill: "#777" });
    if (label) drawChipLabel(x + width / 2, y + height / 2 + 3, 7, label);
  }

  function drawSquareChip(x, y, size, label) {
    for (let i = 0; i < 8; i++) {
      const offset = 4 + (i * (size - 8)) / 8;
      drawChipPin(x - 5, y + offset, 6, 2);
      drawChipPin(x + size - 1, y + offset, 6, 2);
      drawChipPin(x + offset, y - 5, 2, 6);
      drawChipPin(x + offset, y + size - 1, 2, 6);
    }
    drawShape("rect", { x, y, width: size, height: size, rx: 2, fill: "#14161a", stroke: "#555" });
    drawShape("circle", { cx: x + 7, cy: y + 7, r: 2.5, fill: "#777" });
    if (label) drawChipLabel(x + size / 2, y + size / 2 + 3, 8, label);
  }

  function drawElectrolyticCapacitor(centerX, centerY) {
    drawShape("circle", { cx: centerX, cy: centerY, r: 14, fill: "url(#dk-capacitor-gradient)", stroke: "#333" });
    drawShape("path", { d: `M${centerX} ${centerY - 14}A14 14 0 0 1 ${centerX} ${centerY + 14}Z`, fill: "#15171b", opacity: ".75" });
    drawShape("path", { d: `M${centerX - 8} ${centerY}h16M${centerX} ${centerY - 8}v16`, stroke: "#222", "stroke-width": 1.2 });
  }

  function drawCrystal(x, y) {
    drawShape("rect", { x, y, width: 34, height: 13, rx: 6, fill: "url(#dk-metal-gradient)", stroke: "#666" });
    drawShape("text", { x: x + 17, y: y + 10, "text-anchor": "middle", "font-size": 7, "font-family": "monospace", fill: "#333" }).textContent = "25.0";
  }

  function drawPinHeader(x, y, columns, rows) {
    drawShape("rect", { x, y, width: columns * 11 + 6, height: rows * 11 + 6, fill: "#0b0c0e", stroke: "#666" });
    for (let column = 0; column < columns; column++) {
      for (let row = 0; row < rows; row++) {
        drawShape("rect", { x: x + 4 + column * 11, y: y + 4 + row * 11, width: 6, height: 6, fill: "url(#dk-gold-gradient)" });
      }
    }
  }

  for (let row = 0; row < 3; row++) {
    for (let column = 0; column < 2; column++) {
      const x = 100 + column * 38;
      const y = 14 + row * 54;
      drawShape("rect", { x, y, width: 30, height: 38, rx: 3, fill: "#0c0e12", stroke: "#556" });
      drawShape("rect", { x: x + 5, y: y + 6, width: 20, height: 26, fill: "#1d2128" });
    }
  }
  drawCrystal(240, 190);
  drawCrystal(240, 212);
  drawSoicChip(180, 182, 40, 30, "FLASH");
  drawSmallComponentGrid(100, 236, 6, 2, 10, 5, 5, 5);
  for (let i = 0; i < 5; i++) {
    drawShape("circle", { cx: 112 + i * 28, cy: 318, r: 10, fill: "url(#dk-capacitor-gradient)" });
  }

  drawShape("image", {
    href: "images/Motherboard_Parts/M2_SSD.png", x: 0, y: 0, width: 340, height: 90.4,
    transform: "translate(5 200) rotate(90) translate(-170 -45.2)",
  });

  drawShape("rect", { x: 360, y: 100, width: 140, height: 140, rx: 6, fill: "#14181e", stroke: "#9aa3ae", "stroke-width": 3 });
  drawShape("image", { href: "images/Motherboard_Parts/CPU.jpg", x: 360, y: 100, width: 140, height: 140, preserveAspectRatio: "none" });
  drawShape("rect", { x: 360, y: 100, width: 140, height: 140, rx: 5, fill: "none", stroke: "#9aa3ae", "stroke-width": 3 });

  drawShape("image", { href: "images/Motherboard_Parts/GPU.jpg", x: 560, y: 122, width: 92, height: 86, preserveAspectRatio: "none" });
  drawShape("rect", { x: 560, y: 122, width: 92, height: 86, fill: "none", stroke: "#7a8696", "stroke-width": 2 });

  [[348, 88], [512, 88], [348, 252], [512, 252], [548, 112], [664, 112], [548, 218], [664, 218]].forEach(([centerX, centerY]) => {
    drawShape("circle", { cx: centerX, cy: centerY, r: 8, fill: "#0a0a0a", stroke: "#e08a2b", "stroke-width": 3 });
  });

  drawSmallComponentGrid(380, 38, 10, 2, 9, 5, 5, 5);
  drawSmallComponentGrid(560, 50, 6, 2, 9, 5, 5, 5);
  for (let i = 0; i < 6; i++) {
    const x = 360 + i * 30;
    drawShape("rect", { x, y: 268, width: 24, height: 14, rx: 2, fill: "#b8864a", stroke: "#6b4a22" });
    drawShape("rect", { x, y: 272, width: 24, height: 3, fill: "#2a1c0a" });
  }
  for (let i = 0; i < 4; i++) {
    drawShape("rect", { x: 360 + i * 34, y: 304, width: 28, height: 26, rx: 3, fill: "#0f1012", stroke: "#444" });
    drawChipLabel(374 + i * 34, 321, 8, "2R2");
  }
  drawSquareChip(270, 285, 56, "EC");
  drawSoicChip(520, 310, 34, 24, "TPM");
  drawSmallComponentGrid(580, 310, 8, 2, 9, 5, 5, 5);
  drawSmallComponentGrid(570, 256, 6, 2, 9, 5, 5, 5);

  drawSoicChip(790, 24, 44, 26, "BIOS");
  drawSmallComponentGrid(770, 80, 6, 2, 9, 5, 5, 5);
  drawSquareChip(810, 130, 46, "LAN");
  [["#3be07a", 814], ["#ffb02e", 830], ["#3be07a", 846]].forEach(([color, centerX]) => {
    drawShape("circle", { cx: centerX, cy: 200, r: 4, fill: color, stroke: "#0a0a0a" });
    drawShape("circle", { cx: centerX, cy: 200, r: 8, fill: color, opacity: ".22" });
  });
  drawPinHeader(880, 190, 5, 2);
  drawSquareChip(720, 214, 44, "CODEC");
  [740, 774, 808].forEach((centerX) => drawElectrolyticCapacitor(centerX, 322));
  [870, 904].forEach((x) => drawShape("rect", { x, y: 345, width: 26, height: 14, rx: 2, fill: "#d9c36a", stroke: "#8a7a2c" }));

  drawShape("text", { x: 600, y: 360, "font-family": "monospace", "font-size": 10, fill: "#cfe9df", opacity: ".55" }).textContent = "LA-9411P REV 1.0";
})();

function aimCameraAtKeyboard() {
  const keyboardBox = getElement("deck-board").getBoundingClientRect();
  const stageBox = laptopStage.getBoundingClientRect();
  const keyboardCenterX = keyboardBox.left + keyboardBox.width / 2;
  const keyboardCenterY = keyboardBox.top + keyboardBox.height / 2;

  laptopStage.style.transformOrigin = `${keyboardCenterX - stageBox.left}px ${keyboardCenterY - stageBox.top}px`;
  laptopStage.style.setProperty("--dx", `${window.innerWidth / 2 - keyboardCenterX}px`);
  laptopStage.style.setProperty("--dy", `${window.innerHeight / 2 - keyboardCenterY}px`);
}

const skipIntroButton = getElement("skip-intro-button");
const introTimers = [];
const later = (action, ms) => introTimers.push(setTimeout(action, ms));
const clearIntroTimers = () => introTimers.splice(0).forEach(clearTimeout);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const bootLines = document.querySelectorAll("#boot-text i");
bootLines[0].textContent = "> booting portfolio.exe";
bootLines[1].textContent = "> loading projects... ok";
bootLines[2].textContent = `> welcome, ${owner.fullName.split(" ")[0]}`;

function enterPortfolio(delay, withStrip = true) {
  const gap = withStrip ? 2000 : 0;
  if (withStrip) later(() => introScreen.classList.add("strip"), delay);
  later(() => { aimCameraAtKeyboard(); introScreen.classList.add("dive"); skipIntroButton.classList.add("gone"); }, delay + gap);
  later(() => {
    motherboardScreen.style.display = "block";
    void motherboardScreen.offsetWidth;
    motherboardScreen.classList.add("show");
    showSection(0);
  }, delay + gap + 800);
  later(() => { introScreen.style.display = "none"; skipIntroButton.classList.add("gone"); }, delay + gap + 2600);
  later(drawConnectorLine, delay + gap + 2700);
}

function playIntro(firstVisit) {
  clearIntroTimers();
  openLaptopButton.classList.add("gone");
  skipIntroButton.classList.remove("gone");
  introScreen.classList.remove("lit", "t1", "t2", "t3", "booted", "strip");
  introScreen.classList.toggle("dark", firstVisit);

  const s = firstVisit ? 4200 : 0;
  if (firstVisit) later(() => introScreen.classList.add("lit"), s);
  later(() => { motherboardScreen.style.display = "block"; }, firstVisit ? 1200 : 150);
  const o = s + (firstVisit ? 1200 : 400);
  later(() => introScreen.classList.add("open"), o);
  later(() => introScreen.classList.add("t1"), o + 1400);
  later(() => introScreen.classList.add("t2"), o + 1900);
  later(() => introScreen.classList.add("t3"), o + 2400);
  later(() => introScreen.classList.add("booted"), o + 3400);
  enterPortfolio(o + 3500);
}

skipIntroButton.onclick = () => {
  clearIntroTimers();
  skipIntroButton.classList.add("gone");
  openLaptopButton.classList.add("gone");
  introScreen.style.display = "none";
  motherboardScreen.style.display = "block";
  requestAnimationFrame(() => {
    motherboardScreen.classList.add("show");
    showSection(0);
  });
  later(drawConnectorLine, 150);
  later(drawConnectorLine, 900);
};

function closePortfolio() {
  introScreen.style.display = "flex";
  introScreen.className = "open booted dive strip";
  void introScreen.offsetWidth;
  requestAnimationFrame(() => {
    motherboardScreen.classList.remove("show");
    introScreen.classList.remove("dive");
  });
  setTimeout(() => { motherboardScreen.style.display = "none"; }, 1500);
  setTimeout(() => introScreen.classList.remove("strip"), 900);
  setTimeout(() => introScreen.classList.remove("open"), 2700);
  setTimeout(() => openLaptopButton.classList.remove("gone"), 4300);
}

openLaptopButton.onclick = () => {
  if (prefersReducedMotion) {
    openLaptopButton.classList.add("gone");
    introScreen.classList.add("open", "booted");
    enterPortfolio(1200, false);
  } else playIntro(false);
};
getElement("close-portfolio-button").onclick = closePortfolio;


/* --------------------------- 6. Information card --------------------------- */

const cardComponentLabel = getElement("card-component-label");
const cardCounter = getElement("card-counter");
const cardBody = getElement("card-body");
const infoCard = getElement("info-card");
const connectorLine = getElement("connector-line");

cardBody.addEventListener("click", (event) => {
  const clickedTab = event.target.closest(".project-tab");
  if (!clickedTab) return;
  cardBody.querySelectorAll(".project-tab").forEach((tab) => {
    tab.classList.toggle("active", tab === clickedTab);
  });
  cardBody.querySelectorAll(".project-panel").forEach((panel) => {
    panel.hidden = panel.dataset.panel !== clickedTab.dataset.tab;
  });
});

function showSection(sectionIndex) {
  currentSectionIndex = sectionIndex;
  const section = infoSections[sectionIndex];

  infoSections.forEach((otherSection, otherIndex) => {
    getHotspot(otherSection).classList.toggle("active", otherIndex === sectionIndex);
  });

  cardComponentLabel.textContent = `${section.componentName} · ${section.componentType}`;
  cardCounter.textContent = `0${sectionIndex + 1} / 0${infoSections.length}`;

  const rowsHtml = section.rows.map((row) => `<dt>${row.label}</dt><dd>${row.valueHtml}</dd>`).join("");
  cardBody.innerHTML = `${section.photoHtml || ""}<h2>${escapeHtml(section.title)}</h2>${section.introHtml || ""}<dl>${rowsHtml}</dl>${section.extraHtml || ""}`;
  cardBody.scrollTop = 0;

  setTimeout(drawConnectorLine, 30);
}

const showNextSection = () => showSection((currentSectionIndex + 1) % infoSections.length);
const showPreviousSection = () => showSection((currentSectionIndex + infoSections.length - 1) % infoSections.length);

function drawConnectorLine() {
  const partBox = getHotspot(infoSections[currentSectionIndex]).getBoundingClientRect();
  const cardBox = infoCard.getBoundingClientRect();
  const isPhoneLayout = window.innerWidth <= 900;
  let pathData;

  if (isPhoneLayout) {
    const cardCenterX = cardBox.left + cardBox.width / 2;
    const partCenterX = partBox.left + partBox.width / 2;
    pathData = `M${partCenterX} ${partBox.bottom}L${partCenterX} ${cardBox.top - 12}L${cardCenterX} ${cardBox.top - 12}L${cardCenterX} ${cardBox.top}`;
  } else {
    const partCenterY = partBox.top + partBox.height / 2;
    const middleX = (partBox.right + cardBox.left) / 2;
    pathData = `M${partBox.right} ${partCenterY}L${middleX} ${partCenterY}L${middleX} ${cardBox.top + 70}L${cardBox.left} ${cardBox.top + 70}`;
  }

  connectorLine.style.animation = "none";
  connectorLine.setAttribute("d", pathData);
  void connectorLine.getBoundingClientRect();
  connectorLine.style.animation = "";
}

getElement("next-button").onclick = showNextSection;
getElement("back-button").onclick = showPreviousSection;

infoSections.forEach((section, index) => {
  getHotspot(section).onclick = () => showSection(index);
});

motherboardScreen.addEventListener("transitionend", (event) => {
  if (event.propertyName === "transform" && event.target === motherboardScreen) drawConnectorLine();
});

window.addEventListener("resize", () => {
  if (motherboardScreen.classList.contains("show")) drawConnectorLine();
});

/* --------------------------- Certificate viewer --------------------------- */

const certificateViewer = getElement("certificate-viewer");
const certificateImage = getElement("certificate-image");
const certificateMissingNote = getElement("certificate-missing");
const isCertificateOpen = () => !certificateViewer.hidden;

function openCertificate(imagePath, title) {
  certificateMissingNote.hidden = true;
  certificateImage.hidden = false;
  certificateImage.alt = `${title} certificate`;
  certificateImage.src = imagePath;
  certificateViewer.hidden = false;
}

function closeCertificate() {
  certificateViewer.hidden = true;
  certificateImage.removeAttribute("src");
}

certificateImage.onerror = () => {
  certificateImage.hidden = true;
  certificateMissingNote.hidden = false;
};

cardBody.addEventListener("click", (event) => {
  const certificateButton = event.target.closest("[data-certificate-image]");
  if (certificateButton) openCertificate(certificateButton.dataset.certificateImage, certificateButton.dataset.certificateTitle || "");
});
cardBody.addEventListener("keydown", (event) => {
  const certificateCard = event.target.closest && event.target.closest("[data-certificate-image]");
  if (certificateCard && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    certificateCard.click();
  }
});
getElement("close-certificate-button").onclick = closeCertificate;
certificateViewer.addEventListener("click", (event) => { if (event.target === certificateViewer) closeCertificate(); });

window.addEventListener("keydown", (event) => {
  if (isCertificateOpen()) {
    if (event.key === "Escape") closeCertificate();
    return;
  }
  if (!motherboardScreen.classList.contains("show")) return;
  if (event.key === "ArrowRight") showNextSection();
  if (event.key === "ArrowLeft") showPreviousSection();
});

if (prefersReducedMotion) {
  introScreen.classList.remove("dark");
  introScreen.classList.add("booted");
  skipIntroButton.classList.add("gone");
  openLaptopButton.classList.remove("gone");
} else playIntro(true);