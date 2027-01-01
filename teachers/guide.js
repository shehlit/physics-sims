"use strict";
const $ = (id) => document.getElementById(id);
const levels = {
  igcse_core: "0625 Core",
  igcse_extended: "0625 Extended",
  cie_as: "9702 AS",
  cie_a2: "9702 A2",
  ib_sl: "IB SL",
  ib_hl: "IB HL",
  spm: "SPM",
  stpm: "STPM",
  uec: "Senior UEC",
};
const params = new URLSearchParams(location.search);
let version = params.get("version") === "original" ? "original" : "v3";
let current =
  lessons.find((x) => x.path === params.get("lesson")) || lessons[0];
let matches = [];
const number = (item) => String(lessons.indexOf(item) + 1).padStart(2, "0");
const link = (text, url) => {
  const a = document.createElement("a");
  a.textContent = text + " ↗";
  a.href = "../" + url;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
};
for (const [key, label] of Object.entries(levels))
  $("course").add(new Option(label, key));
if (Object.hasOwn(levels, params.get("level")))
  $("course").value = params.get("level");
function show(item, scroll = false) {
  current = item;
  const lesson = version === "v3" ? item.v3 : { ...item.v3, ...item.original };
  const index = lessons.indexOf(item);
  $("picker").value = index;
  for (const btn of $("list").querySelectorAll("button"))
    btn.setAttribute("aria-current", String(+btn.value === index));
  $("prev").disabled = matches.indexOf(item) <= 0;
  $("next").disabled = matches.indexOf(item) >= matches.length - 1;
  for (const key of [
    "goal",
    "question",
    "exit",
    "test",
    "level",
    "setup",
    "answer",
  ])
    $(key).textContent = lesson[key];
  $("status").textContent = "";
  $("title").textContent = item.title;
  document.title = item.title + " | Teacher’s guide";
  const v3 = version === "v3";
  $("topic").textContent =
    "Lesson " +
    number(item) +
    " · " +
    item.topic +
    " · " +
    (v3 ? "V3" : "Original");
  $("levels").textContent =
    (item.file ? "" : "V3 only · ") +
    item.levels
      .filter((k) => v3 || !["spm", "stpm", "uec"].includes(k))
      .map((k) => levels[k])
      .join(" · ");
  $("start").textContent = v3 ? "Explore" : "Set up";
  $("reveal").textContent = v3 ? "Analyse" : "Reveal and compare";
  $("why").textContent = lesson.key + ". " + lesson.why;
  $("options").replaceChildren(
    ...lesson.options.map((text) =>
      Object.assign(document.createElement("li"), { textContent: text }),
    ),
  );
  $("preview").hidden = !v3;
  $("preview").src = "../v3/images/" + item.image;
  const level = $("course").value;
  if (v3 && item.outcomes?.[level])
    $("goal").textContent = item.outcomes[level];
  const query = level ? "level=" + level : "";
  const route = (mode) =>
    item.path + "?mode=" + mode + (query ? "&" + query : "");
  if (v3)
    $("links").replaceChildren(
      link("Explore", route("explore")),
      link("Analyse", route("analyse")),
    );
  else
    $("links").replaceChildren(
      link("Open simulation", item.file + (query ? "?" + query : "")),
    );
  $("variant").textContent = level
    ? "The example uses Full exploration. If a control is missing, select Full exploration or simplify the task. "
    : "";
  if (item.path === "waves/superposition-v3.html")
    $("variant").append(
      v3
        ? link("Original: slits and gratings", item.file)
        : link("V3: signed displacement", item.path),
    );
  for (const el of document.querySelectorAll("details")) el.open = false;
  const url = new URL(location.href);
  url.search = new URLSearchParams({ version, lesson: item.path });
  if (level) url.searchParams.set("level", level);
  history.replaceState(null, "", url);
  if (scroll) window.scrollTo(0, 0);
  const active = $("list").querySelector('[aria-current="true"]');
  if (active && active.offsetWidth) {
    const list = $("list"),
      a = active.getBoundingClientRect(),
      b = list.getBoundingClientRect();
    if (a.top < b.top || a.bottom > b.bottom)
      list.scrollTop += a.top - b.top - b.height / 3;
  }
}
function filter() {
  const q = $("find").value.toLowerCase().trim();
  const course = $("course").value;
  const available = lessons.filter((item) => version === "v3" || item.file);
  const topicOrder = [...new Set(available.map((item) => item.topic))];
  available.sort(
    (a, b) => topicOrder.indexOf(a.topic) - topicOrder.indexOf(b.topic),
  );
  matches = available.filter(
    (item) =>
      (!course || item.levels.includes(course)) &&
      [
        number(item),
        item.title,
        item.topic,
        item.v3.goal,
        item.original.goal,
        ...(version === "v3" ? Object.values(item.outcomes || {}) : []),
        item.file,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );
  $("count").textContent = matches.length
    ? matches.length + " of " + available.length + " lessons"
    : "No matches. Clear filters.";
  $("list").replaceChildren();
  $("picker").replaceChildren();
  $("picker").disabled = !matches.length;
  document.querySelector("article").hidden = !matches.length;
  let topic = "";
  for (const item of matches) {
    if (item.topic !== topic) {
      topic = item.topic;
      $("list").append(
        Object.assign(document.createElement("h4"), { textContent: topic }),
      );
    }
    const btn = document.createElement("button");
    btn.value = lessons.indexOf(item);
    btn.append(
      Object.assign(document.createElement("span"), {
        textContent: number(item),
      }),
      item.title,
    );
    btn.onclick = () => show(item, true);
    $("list").append(btn);
    $("picker").add(new Option(number(item) + " · " + item.title, btn.value));
  }
  if (matches.length) show(matches.includes(current) ? current : matches[0]);
}
function switchVersion(key) {
  if (
    key === "original" &&
    (!current.file || ["spm", "stpm", "uec"].includes($("course").value))
  ) {
    $("course").value = "";
    $("find").value = "";
  }
  for (const option of $("course").options) {
    option.disabled =
      key === "original" && ["spm", "stpm", "uec"].includes(option.value);
  }
  version = key;
  for (const k of ["original", "v3"])
    $(k).setAttribute("aria-pressed", String(k === key));
  $("catalogue").href = key === "v3" ? "../v3/index.html" : "../";
  filter();
}
$("original").onclick = () => switchVersion("original");
$("v3").onclick = () => switchVersion("v3");
$("picker").onchange = () => show(lessons[$("picker").value]);
$("course").onchange = filter;
$("find").oninput = filter;
$("clear").onclick = () => {
  $("course").value = "";
  $("find").value = "";
  filter();
};
$("next").onclick = () => show(matches[matches.indexOf(current) + 1], true);
$("prev").onclick = () => show(matches[matches.indexOf(current) - 1], true);
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    $("status").textContent = "Lesson link copied.";
  } catch {
    $("status").textContent = "Copy this link: " + location.href;
  }
};
let folded = [];
window.onbeforeprint = () => {
  folded = [...document.querySelectorAll("details:not([open])")];
  for (const el of folded) el.open = true;
};
window.onafterprint = () => {
  for (const el of folded) el.open = false;
};
$("print").onclick = () => window.print();
switchVersion(version);
