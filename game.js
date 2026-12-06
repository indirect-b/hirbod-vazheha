/* هیربدِ واژه‌ها — بازی با واژه‌ها + واژه‌ی روز
   واژه‌ها از words.json خوانده می‌شوند؛ بدون بک‌اند. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var STORE_KEY = "hirbod-game-v1";
  var HINTS_PER_LEVEL = 3;
  var HINT_COST = 5;
  var LEVEL_BONUS = 20;

  function normalize(s) {
    return (s || "")
      .replace(/[‌\u200c\u200f\u200e]/g, "")
      .replace(/[آأإ]/g, "ا")
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/ؤ/g, "و")
      .replace(/ة/g, "ه")
      .trim();
  }
  function faNum(n) { return n.toLocaleString("fa-IR"); }

  var gameRoot = document.getElementById("game-root");
  var wotdCard = document.getElementById("wotd-card");
  if (!gameRoot && !wotdCard) return;

  var state = { level: 0, score: 0, levelScore: 0, found: [], hinted: [], hintsLeft: HINTS_PER_LEVEL };
  try {
    var saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (saved && typeof saved.level === "number" && typeof saved.score === "number") {
      state.level = saved.level | 0;
      state.score = saved.score | 0;
      state.levelScore = saved.levelScore | 0;
      state.found = Array.isArray(saved.found) ? saved.found : [];
      state.hinted = Array.isArray(saved.hinted) ? saved.hinted : [];
      state.hintsLeft = typeof saved.hintsLeft === "number" ? saved.hintsLeft : HINTS_PER_LEVEL;
    }
  } catch (e) { /* حافظه‌ی محلی در دسترس نیست؛ بازی بدون ذخیره ادامه می‌دهد */ }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* نادیده */ }
  }

  var data = null;
  var current = []; /* حروف انتخاب‌شده‌ی پاسخ جاری: [{letter, tile}] */
  var tiles = [];

  function $(id) { return document.getElementById(id); }

  /* ---------- واژه‌ی روز: قطعی بر اساس روز سال ---------- */
  function renderDaily(list) {
    if (!wotdCard || !list || !list.length) return;
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    var doy = Math.floor((now - start) / 86400000);
    var entry = list[doy % list.length];
    $("wotd-word").textContent = entry.w;
    $("wotd-meaning").textContent = entry.meaning;
    var verseBox = $("wotd-verse");
    if (entry.verse && entry.poet) {
      $("wotd-verse-text").textContent = entry.verse;
      var cite = "— " + entry.poet;
      if (entry.ghazal) cite += "، غزل " + faNum(entry.ghazal);
      $("wotd-verse-poet").textContent = cite;
      verseBox.hidden = false;
    } else {
      verseBox.hidden = true;
    }
  }

  /* ---------- بازی ---------- */
  function levelData() {
    return data.levels[Math.min(state.level, data.levels.length - 1)];
  }
  function isFound(w) { return state.found.indexOf(normalize(w)) !== -1; }
  function isHinted(w) { return state.hinted.indexOf(normalize(w)) !== -1; }
  function levelComplete() {
    return levelData().words.every(function (wd) { return isFound(wd.w); });
  }

  function renderDots() {
    var dots = $("game-dots");
    dots.innerHTML = "";
    data.levels.forEach(function (_, i) {
      var d = document.createElement("span");
      d.className = "game-dot" + (i < state.level ? " done" : "") + (i === state.level ? " current" : "");
      d.title = "مرحله‌ی " + faNum(i + 1);
      dots.appendChild(d);
    });
  }

  function renderTargets() {
    var list = $("game-targets");
    list.innerHTML = "";
    levelData().words.forEach(function (wd) {
      var li = document.createElement("li");
      var found = isFound(wd.w);
      var hinted = isHinted(wd.w);
      li.className = "game-target" + (found ? " found" : "") + (hinted && !found ? " hinted" : "");
      if (found) {
        var w = document.createElement("p");
        w.className = "game-target-word";
        w.textContent = wd.w;
        var m = document.createElement("p");
        m.className = "game-target-meaning";
        m.textContent = wd.meaning;
        var ex = document.createElement("p");
        ex.className = "game-target-example";
        ex.textContent = wd.example;
        li.appendChild(w);
        li.appendChild(m);
        li.appendChild(ex);
      } else {
        var dots = document.createElement("p");
        dots.className = "game-target-dots";
        dots.textContent = Array(normalize(wd.w).length + 1).join("• ");
        dots.setAttribute("aria-label", "واژه‌ای " + faNum(normalize(wd.w).length) + " حرفی، هنوز پیدا نشده");
        li.appendChild(dots);
        if (hinted) {
          var hm = document.createElement("p");
          hm.className = "game-target-meaning";
          hm.textContent = "راهنما: " + wd.meaning;
          li.appendChild(hm);
        }
      }
      list.appendChild(li);
    });
  }

  function renderTiles() {
    var box = $("game-tiles");
    box.innerHTML = "";
    tiles = [];
    levelData().letters.forEach(function (letter, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "game-tile";
      b.textContent = letter;
      b.setAttribute("aria-label", "حرف " + letter);
      b.addEventListener("click", function () { pickTile(i); });
      box.appendChild(b);
      tiles.push({ letter: letter, el: b, used: false });
    });
  }

  function renderAnswer() {
    var box = $("game-answer");
    box.innerHTML = "";
    if (!current.length) {
      var ph = document.createElement("span");
      ph.className = "game-answer-empty";
      ph.textContent = "واژه را بسازید…";
      box.appendChild(ph);
      return;
    }
    current.forEach(function (pick) {
      var s = document.createElement("span");
      s.className = "game-answer-letter";
      s.textContent = pick.letter;
      box.appendChild(s);
    });
  }

  function setMsg(text, kind) {
    var m = $("game-msg");
    m.textContent = text || "";
    m.className = "game-msg" + (kind ? " " + kind : "");
  }

  function renderTop() {
    $("game-level").textContent = "مرحله‌ی " + faNum(state.level + 1) + " از " + faNum(data.levels.length);
    $("game-score").textContent = faNum(state.score);
    $("game-hints-left").textContent = faNum(state.hintsLeft);
    $("game-hint").disabled = state.hintsLeft <= 0 || levelComplete();
    var done = $("game-done");
    if (levelComplete()) {
      var allDone = state.level >= data.levels.length - 1;
      $("game-done-title").textContent = allDone
        ? "آفرین! همه‌ی مرحله‌ها تمام شد."
        : "آفرین! این مرحله تمام شد.";
      $("game-done-text").textContent = "امتیاز شما: " + faNum(state.score) + (allDone ? "" : " — جایزه‌ی مرحله: " + faNum(LEVEL_BONUS) + " امتیاز");
      $("game-next").textContent = allDone ? "بازی از اول" : "مرحله‌ی بعد";
      done.hidden = false;
    } else {
      done.hidden = true;
    }
  }

  function render() {
    renderDots();
    renderTargets();
    renderTiles();
    renderAnswer();
    setMsg("");
    $("game-hint-text").hidden = true;
    renderTop();
  }

  function pickTile(i) {
    if (!data) return;
    var t = tiles[i];
    if (!t || t.used) return;
    t.used = true;
    t.el.disabled = true;
    t.el.classList.add("used");
    current.push({ letter: t.letter, tile: i });
    renderAnswer();
    setMsg("");
  }

  function unpickLast() {
    var pick = current.pop();
    if (!pick) return;
    var t = tiles[pick.tile];
    t.used = false;
    t.el.disabled = false;
    t.el.classList.remove("used");
    renderAnswer();
  }

  function clearAnswer() {
    current.slice().forEach(function () { unpickLast(); });
    setMsg("");
  }

  function submitAnswer() {
    if (!data) return;
    if (!current.length) return;
    var answer = normalize(current.map(function (p) { return p.letter; }).join(""));
    var target = levelData().words.find(function (wd) {
      return normalize(wd.w) === answer && !isFound(wd.w);
    });
    if (target) {
      state.found.push(answer);
      var pts = normalize(target.w).length * 10;
      state.score += pts;
      state.levelScore += pts;
      clearAnswer();
      setMsg("درست است! «" + target.w + "» — " + target.meaning, "ok");
      var completed = levelComplete();
      if (completed) {
        state.score += LEVEL_BONUS;
        state.levelScore += LEVEL_BONUS;
      }
      save();
      renderTargets();
      renderTop();
      return;
    }
    var already = levelData().words.some(function (wd) { return normalize(wd.w) === answer; });
    if (!reduceMotion) {
      var box = $("game-answer");
      box.classList.remove("shake");
      void box.offsetWidth;
      box.classList.add("shake");
    }
    clearAnswer();
    setMsg(already ? "این واژه را پیش‌تر پیدا کرده‌اید." : "این واژه در این مرحله نیست — دوباره تلاش کنید.", "err");
  }

  function useHint() {
    if (!data) return;
    if (state.hintsLeft <= 0 || levelComplete()) return;
    var target = levelData().words.find(function (wd) { return !isFound(wd.w) && !isHinted(wd.w); });
    if (!target) return;
    state.hinted.push(normalize(target.w));
    state.hintsLeft -= 1;
    state.score = Math.max(0, state.score - HINT_COST);
    save();
    var ht = $("game-hint-text");
    ht.textContent = "راهنما: " + target.meaning + " (۵ امتیاز کم شد)";
    ht.hidden = false;
    renderTargets();
    renderTop();
  }

  function restartLevel() {
    if (!data) return;
    state.score = Math.max(0, state.score - state.levelScore);
    state.levelScore = 0;
    state.found = [];
    state.hinted = [];
    state.hintsLeft = HINTS_PER_LEVEL;
    save();
    render();
    setMsg("مرحله از اول شروع شد.");
  }

  function nextLevel() {
    if (!data) return;
    if (state.level >= data.levels.length - 1) {
      resetAll();
      return;
    }
    state.level += 1;
    state.levelScore = 0;
    state.found = [];
    state.hinted = [];
    state.hintsLeft = HINTS_PER_LEVEL;
    save();
    render();
    var el = $("game");
    if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  function resetAll() {
    state = { level: 0, score: 0, levelScore: 0, found: [], hinted: [], hintsLeft: HINTS_PER_LEVEL };
    save();
    render();
    setMsg("بازی از اول شروع شد.");
  }

  /* ---------- راه‌اندازی ---------- */
  fetch("words.json?v=1")
    .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
    .then(function (json) {
      if (!json || !json.levels || !json.levels.length) throw new Error("bad data");
      data = json;
      if (state.level >= data.levels.length) {
        state.level = 0; state.found = []; state.hinted = []; state.hintsLeft = HINTS_PER_LEVEL; state.levelScore = 0;
      }
      renderDaily(data.daily);
      render();
    })
    .catch(function () {
      if (gameRoot) {
        gameRoot.innerHTML = "";
        var p = document.createElement("p");
        p.className = "game-error";
        p.textContent = "بارگذاری واژه‌ها ممکن نشد؛ لطفاً صفحه را تازه کنید.";
        gameRoot.appendChild(p);
      }
    });

  $("game-submit").addEventListener("click", submitAnswer);
  $("game-clear").addEventListener("click", clearAnswer);
  $("game-hint").addEventListener("click", useHint);
  $("game-restart").addEventListener("click", restartLevel);
  $("game-next").addEventListener("click", nextLevel);
  $("game-reset-all").addEventListener("click", resetAll);
  $("game-answer").addEventListener("click", unpickLast);

  /* صفحه‌کلید فیزیکی: تایپ حروف، Backspace برای حذف، Enter برای ثبت */
  document.addEventListener("keydown", function (ev) {
    if (!data) return;
    var tag = (ev.target && ev.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (ev.key === "Enter") { submitAnswer(); return; }
    if (ev.key === "Backspace") { unpickLast(); ev.preventDefault(); return; }
    var letter = normalize(ev.key);
    if (letter.length !== 1) return;
    var idx = tiles.findIndex(function (t) { return !t.used && normalize(t.letter) === letter; });
    if (idx !== -1) pickTile(idx);
  });
})();
