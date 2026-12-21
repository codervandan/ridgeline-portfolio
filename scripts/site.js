// Ridgeline · Vanilla JS so a fork can run directly from disk or from any subdirectory.
(() => {
  "use strict";

  const $ = selector => document.querySelector(selector);
  const $$ = selector => document.querySelectorAll(selector);
  const root = document.documentElement;
  const person = portfolio.name.join(" ");

  function element(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function icon(id) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.classList.add("icon");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#" + id);
    svg.append(use);
    return svg;
  }

  function external(label, href, className = "text-link") {
    const anchor = element("a", className, label);
    if (isHTTPS(href)) {
      anchor.href = href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    return anchor;
  }

  function isHTTPS(href) {
    try { return new URL(href).protocol === "https:"; }
    catch { return false; }
  }

  function saveSetting(key, value) {
    try { localStorage.setItem("ridgeline." + key, value); }
    catch { /* Storage is optional. */ }
  }

  function applyTheme(night) {
    const mode = night ? "night" : "day";
    root.dataset.theme = mode;
    const art = night ? portfolio.landscape.night : portfolio.landscape.day;
    const panorama = $(".panorama");
    if (panorama.dataset.src !== art) {
      const scene = new Image();
      scene.alt = "";
      scene.fetchPriority = "high";
      scene.addEventListener("load", () => {
        if (panorama.dataset.src === art) panorama.replaceChildren(scene);
      });
      panorama.dataset.src = art;
      scene.src = art;
    }
    const label = night ? "Switch to day theme" : "Switch to night theme";
    $(".theme").setAttribute("aria-label", label);
    $(".theme").title = label;
    $(".theme use").setAttribute("href", night ? "#sun" : "#moon");
    $('meta[name="theme-color"]').content = night ? "#06232e" : "#fcf6e8";
  }

  applyTheme(root.dataset.theme === "night");
  $(".theme").addEventListener("click", () => {
    applyTheme(root.dataset.theme !== "night");
    saveSetting("theme", root.dataset.theme);
  });

  // Keep the mobile navigation usable by keyboard and touch.
  const menu = $(".menu");
  function openMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    $(".menu use").setAttribute("href", open ? "#close" : "#menu");
    $("#navigation").classList.toggle("open", open);
    if (open) $("#navigation a").focus();
  }
  menu.addEventListener("click", () => openMenu(menu.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("click", e => {
    if (!menu.contains(e.target) && $("#navigation").classList.contains("open")) openMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && $("#navigation").classList.contains("open")) {
      openMenu(false);
      menu.focus();
    }
  });
  document.addEventListener("focusin", e => {
    if (!e.target.closest(".nav") && $("#navigation").classList.contains("open")) openMenu(false);
  });
  matchMedia("(min-width: 761px)").addEventListener("change", () => openMenu(false));

  document.title = person + " — " + portfolio.role;
  $('meta[name="description"]').content = person + ", " + portfolio.role + ". " + portfolio.intro;
  $$("[data-field]").forEach(el => {
    el.textContent = portfolio[el.dataset.field];
    if (!el.textContent) el.hidden = true;
  });
  portfolio.name.forEach((line, i) => {
    const text = element("span", "name-line", line);
    if (i === portfolio.name.length - 1) text.append(element("span", "period", "."));
    $("#name").append(text, " ");
  });
  $("#credit").textContent = person;
  $("#email").textContent = portfolio.email;
  $("#email").href = "mailto:" + portfolio.email;
  $$(".socials").forEach(group => {
    for (const [id, name] of [["github", "GitHub"], ["linkedin", "LinkedIn"]]) {
      if (!isHTTPS(portfolio[id])) continue;
      const link = external("", portfolio[id], "icon-button");
      link.setAttribute("aria-label", name);
      link.title = name;
      link.append(icon(id));
      group.append(link);
    }
    if (!group.childElementCount) group.hidden = true;
  });

  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      hour: "numeric", minute: "2-digit", timeZone: portfolio.timeZone,
    });
    const clock = $("#clock");
    function updateClock() {
      const date = new Date();
      clock.dateTime = date.toISOString();
      clock.textContent = formatter.format(date);
    }
    updateClock();
    setInterval(updateClock, 15000);
  } catch { $("#clock").hidden = true; }
  if (!portfolio.location) $(".locale").hidden = true;

  let feedbackTimer;
  $("#copy-email").addEventListener("click", async () => {
    const status = $("#copy-status");
    try {
      await navigator.clipboard.writeText(portfolio.email);
      status.textContent = "Email copied";
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren($("#email"));
      status.textContent = "Email selected. Use Copy to save it.";
    }
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => { status.textContent = ""; }, 3500);
  });

  // A single native dialog handles case studies and the reusable template guide.
  const reader = $("#reader");
  const body = $("#reader-content");
  function startPage(category, title) {
    body.replaceChildren(element("p", "mono", category));
    const heading = element("h2", "", title);
    heading.id = "reader-title";
    body.append(heading);
  }
  function showPage() {
    reader.showModal();
    reader.scrollTop = 0;
  }
  reader.addEventListener("click", e => { if (e.target === reader) reader.close(); });
  reader.addEventListener("close", () => body.replaceChildren());

  function readProject(project) {
    startPage(project.category, project.title);
    body.append(element("p", "stack", project.stack.join(" · ")));
    body.append(element("p", "", project.problem), element("p", "", project.solution));
    if (project.demo) {
      const panel = element("div", "demo");
      mountDemo(project.demo, panel);
      if (panel.childElementCount) body.append(panel);
    }
    if (project.note) body.append(element("p", "note", project.note));
    if (project.detail) body.append(element("p", "", project.detail));
    const links = element("div", "links");
    for (const [label, href] of project.links || []) {
      if (isHTTPS(href)) links.append(external(label, href));
    }
    if (links.childElementCount) body.append(links);
    showPage();
  }

  for (const project of portfolio.projects) {
    const card = element("article", "project");
    const cover = element("div", "project__cover");
    const photo = new Image();
    photo.src = project.image;
    photo.alt = "";
    photo.loading = "lazy";
    cover.append(photo);

    const info = element("div", "project__info");
    const heading = element("h3");
    const button = element("button", "project__open", project.title);
    button.setAttribute("aria-label", "View " + project.title + " case study");
    button.setAttribute("aria-haspopup", "dialog");
    button.addEventListener("click", () => readProject(project));
    heading.append(button);
    info.append(element("p", "mono", project.category), heading, element("p", "project__description", project.summary));
    const action = element("span", "project__action");
    action.setAttribute("aria-hidden", "true");
    action.append(icon("plus"));
    card.append(cover, info, action);
    $("#gallery").append(card);
  }

  function setLayout(layout) {
    $("#gallery").classList.toggle("is-list", layout === "list");
    $$("[data-layout]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.layout === layout));
    });
  }
  $$("[data-layout]").forEach(btn => btn.addEventListener("click", () => {
    setLayout(btn.dataset.layout);
    saveSetting("layout", btn.dataset.layout);
  }));
  try { if (localStorage.getItem("ridgeline.layout") === "list") setLayout("list"); }
  catch { /* Keep the grid. */ }

  for (const p of portfolio.bio) $("#bio").append(element("p", "", p));
  for (const job of portfolio.experience) {
    const block = element("article", "position");
    block.append(element("h4", "", job.title), element("p", "employer", job.organization + " · " + job.when), element("p", "", job.detail));
    $("#positions").append(block);
  }
  if (!portfolio.experience.length) $(".experience").hidden = true;

  const journey = portfolio.journey;
  if (journey && journey.groups.length) {
    $("#journey-title").append(journey.title, element("span", "period", "."));
    $("#journey-intro").textContent = journey.caption;
    journey.groups.forEach((group, i) => {
      const details = element("details");
      details.name = "curriculum";
      details.open = i === 0;
      const heading = element("summary");
      heading.append(element("span", "mono", group.range), element("strong", "", group.label), icon("plus"));
      const list = element("ul");
      for (const topic of group.lessons) list.append(element("li", "", topic));
      details.append(heading, list, element("p", "", group.takeaway));
      if (group.link && isHTTPS(group.link[1])) details.append(external(...group.link));
      $("#chapters").append(details);
    });
  } else {
    $("#journey").hidden = true;
    $('a[href="#journey"]').hidden = true;
  }

  function getRepository() {
    const githubRepo = /^https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/;
    if (githubRepo.test(portfolio.repository)) return portfolio.repository.replace(/\/$/, "");
    const pages = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
    if (!pages) return "";
    const segment = location.pathname.split("/")[1];
    const name = segment && segment !== "index.html" ? segment : location.hostname;
    const url = "https://github.com/" + pages[1] + "/" + name;
    return githubRepo.test(url) ? url : "";
  }

  $("#template").addEventListener("click", () => {
    startPage("Portfolio template", portfolio.template.name);
    const repo = getRepository();
    const intro = repo ? "Fork this site on GitHub" : "Start with a copy of the source folder";
    body.append(element("p", "", intro + ". Open index.html in a browser to preview it. No installation or build step is needed."));
    const steps = element("ol");
    for (const text of [
      "Edit portfolio.js to add your name, contact links, projects, and learning history.",
      "Swap the illustrations if you like and update the page title and description in index.html.",
      "Keep the license files with your copy. Publish the folder on any static host.",
    ]) steps.append(element("li", "", text));
    body.append(steps);
    const links = element("div", "links");
    if (repo) {
      const fork = external("Fork on GitHub", repo + "/fork", "button button--primary");
      fork.prepend(icon("fork"));
      links.append(fork, external("View source", repo));
    }
    if (portfolio.template.archive) {
      const download = element("a", "button button--primary", "Download ZIP");
      download.href = portfolio.template.archive;
      download.download = "";
      links.append(download);
    }
    if (!repo) {
      const guide = element("a", "text-link", "Setup guide");
      guide.href = "README.md";
      guide.download = "README.md";
      links.append(guide);
    }
    body.append(links, element("p", "note", "Original template by Daniel Quintana. Code released under the MIT License. Font licenses are included."));
    showPage();
  });
})();
