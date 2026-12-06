/* هیربدِ واژه‌ها — جستجوی سمت‌کاربر + فال حافظ + فرم تماس + ناوبری موبایل
   بدون بک‌اند؛ بدون وابستگی خارجی. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- لودر برنددار (زیر ۲ ثانیه) ---------- */
  var loader = document.getElementById("loader");
  function hideLoader() {
    if (!loader) return;
    if (reduceMotion) { loader.remove(); return; }
    loader.classList.add("done");
    setTimeout(function () { loader.remove(); }, 500);
  }
  if (document.readyState === "complete") { setTimeout(hideLoader, 400); }
  else { window.addEventListener("load", function () { setTimeout(hideLoader, 400); }); }
  setTimeout(hideLoader, 1800); /* سقف سخت: هرگز بیشتر از ۲ ثانیه نمی‌ماند */

  /* ---------- ناوبری موبایل ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var mainNav = document.getElementById("main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mainNav.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- ورود بخش‌ها: فقط opacity، با IntersectionObserver ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- نمایه‌ی جستجو ---------- */
  var FALLBACK_INDEX = [
    { id: "home", title: "خانه — هیربدِ واژه‌ها", section: "خانه", url: "#home", keywords: "خانه معرفی خوش‌آمد هیربد واژه‌ها مهدی خالقی", text: "خانه‌ی مجازی کلاس ادبیات؛ درس‌گفتارها، جزوه‌ها، نمونه‌سؤال‌ها و نوشته‌هایی درباره‌ی زبان و ادبیات فارسی." },
    { id: "fal", title: "فال حافظ", section: "خانه", url: "#fal", keywords: "فال فال حافظ دیوان حافظ غزل بیت حافظ شیراز", text: "یک بیت واقعی و تأییدشده از دیوان حافظ؛ با شماره‌ی غزل و پیوند به گنجور." },
    { id: "about", title: "درباره من — مهدی خالقی", section: "درباره من", url: "#about", keywords: "درباره معرفی دبیر مهدی خالقی دبیر ادبیات استاد ادبیات استاد مهدی خالقی عکس شهرری پردیس شهید مفتح فرهور کارشناسی ارشد رتبه اول آموزش و پرورش ۱۳۹۸", text: "مهدی خالقی، دبیر تخصصی ادبیات و علوم و فنون ادبی؛ سابقه تدریس رسمی از ۱۳۹۸؛ دانشجوی کارشناسی ارشد آموزش زبان و ادبیات فارسی؛ دبیر پیشین انجمن ادبیات پردیس شهید مفتح شهرری؛ مدیر مسئول و سردبیر نشریه فرهور؛ رتبه اول علمی کارشناسی با معدل ۱۸/۵۷." },
    { id: "lessons", title: "درس‌ها", section: "درس‌ها", url: "#lessons", keywords: "درس درس‌گفتار ادبیات فارسی تدریس کلاس خوانش متن", text: "درس‌گفتارهای ادبیات فارسی — از کلاس تا خوانش متن." },
    { id: "handouts", title: "جزوه‌ها", section: "جزوه‌ها", url: "#handouts", keywords: "جزوه جزوه‌ها خلاصه دست‌نویس مباحث ادبیات", text: "جزوه‌های درسی و خلاصه‌ی مباحث ادبیات." },
    { id: "questions", title: "نمونه سوال‌ها", section: "نمونه سوال‌ها", url: "#questions", keywords: "نمونه سوال نمونه سؤال امتحان تمرین آمادگی آزمون", text: "نمونه‌سؤال‌های امتحانی برای تمرین و آمادگی." },
    { id: "blog", title: "بلاگ", section: "بلاگ", url: "#blog", keywords: "بلاگ نوشته نقد خوانش مقاله ادبیات", text: "نوشته‌ها، نقدها و خوانش‌هایی درباره‌ی ادبیات فارسی." },
    { id: "papers", title: "مقالات و ارائه‌ها", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "مقاله ارائه پژوهش همایش کنفرانس هدایت کافکا سعدی حافظ خاقانی بوف کور گوتیک فرهور", text: "مقالات و ارائه‌های پژوهشی مهدی خالقی در همایش‌ها و کنفرانس‌های ادبیات فارسی." },
    { id: "paper-1", title: "بررسی تطبیقی فضای گوتیک در بوف کور صادق هدایت و الجزار حسن الجندی", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "بوف کور صادق هدایت گوتیک حسن الجندی الجزار فضای گوتیک تطبیقی همایش بین‌المللی دانشجویان ادبیات تاریخ مطالعات فرهنگی ۱۴۰۴ 1404", text: "چهارمین همایش بین‌المللی دانشجویان ادبیات، تاریخ و مطالعات فرهنگی — ۱۴۰۴." },
    { id: "paper-2", title: "بررسی قشربندی اجتماعی و شخصیت‌ها در آثار صادق هدایت و فرانتس کافکا", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "قشربندی اجتماعی صادق هدایت فرانتس کافکا کافکا شخصیت کنفرانس ملی نوآوری و تحقیق در فرهنگ زبان ادبیات فارسی ۱۴۰۳ 1403", text: "پنجمین کنفرانس ملی نوآوری و تحقیق در فرهنگ، زبان و ادبیات فارسی — ۱۴۰۳." },
    { id: "paper-3", title: "بررسی مولفه‌های فرمالیستی در بوستان سعدی", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "فرمالیست فرمالیستی بوستان سعدی سعدی بوستان کنفرانس سراسری مطالعات یافته‌های نوین فرهنگ تاریخ ادبیات ایران ۱۴۰۱ 1401", text: "دومین کنفرانس سراسری مطالعات و یافته‌های نوین در حوزه فرهنگ، تاریخ و ادبیات ایران — ۱۴۰۱." },
    { id: "paper-4", title: "بررسی فضای گوتیک مجموعه داستان «سایه روشن» صادق هدایت", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "گوتیک سایه روشن صادق هدایت هدایت مجموعه داستان همایش ملی متن‌پژوهی ادبی هنر ادبیات عرفانی ۱۴۰۱ 1401", text: "یازدهمین همایش ملی متن‌پژوهی ادبی، هنر و ادبیات عرفانی — ۱۴۰۱." },
    { id: "paper-5", title: "طنز اجتماعی در آثار سعدی و ملک‌الشعرای بهار", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "طنز اجتماعی سعدی ملک‌الشعرای بهار بهار طنز کنفرانس بین‌المللی زبان ادبیات تاریخ تمدن ۱۴۰۱ 1401", text: "هشتمین کنفرانس بین‌المللی زبان، ادبیات، تاریخ و تمدن — ۱۴۰۱." },
    { id: "paper-6", title: "بررسی تقویت مهارت خواندن در اشعار خاقانی شروانی", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "مهارت خواندن خاقانی شروانی خاقانی شروانی همایش ملی دانش آموزش محتوا PCK آموزش زبان ادبیات فارسی ۱۴۰۴ 1404", text: "ششمین همایش ملی دانش آموزش محتوا (PCK) در رشته آموزش زبان و ادبیات فارسی — ۱۴۰۴." },
    { id: "paper-7", title: "بررسی روان‌شناسی شفقت گیلبرت در غزلیات حافظ", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "روان‌شناسی شفقت گیلبرت شفقت غزلیات حافظ حافظ غزل علی‌اکبر کمالی‌نهاد محمدجواد سلطانی‌منش کمالی‌نهاد سلطانی‌منش همایش ملی دانش آموزش محتوا PCK آموزش زبان ادبیات فارسی ۱۴۰۲ 1402", text: "چهارمین همایش ملی دانش آموزش محتوا (PCK) در رشته آموزش زبان و ادبیات فارسی — ۱۴۰۲. با علی‌اکبر کمالی‌نهاد و محمدجواد سلطانی‌منش." },
    { id: "paper-8", title: "نقش فناوری‌های نوین در بهبود فرایند آموزش واژگان و مفاهیم دشوار شاهنامه", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "فناوری‌های نوین فناوری نوین آموزش واژگان واژگان مفاهیم دشوار شاهنامه فردوسی نهمین همایش بین‌المللی زبان و ادبیات فارسی ۱۴۰۵ 1405", text: "نهمین همایش بین‌المللی زبان و ادبیات فارسی — ۱۴۰۵." },
    { id: "game", title: "بازی با واژه‌ها", section: "بازی با واژه‌ها", url: "#game", keywords: "بازی بازی با واژه‌ها آمیرزا واژه حروف حدس واژه سرگرمی امتیاز", text: "حروف را کنار هم بچینید و واژه‌های پنهان هر مرحله را پیدا کنید؛ با معنی و مثال." },
    { id: "word-of-day", title: "واژه‌ی روز", section: "واژه‌ی روز", url: "#word-of-day", keywords: "واژه‌ی روز واژه روز کلمه‌ی روز معنی واژه بیت روز", text: "هر روز یک واژه‌ی ادبی با معنی آن؛ گاهی با یک بیت از شاعران." },
    { id: "contact", title: "تماس — ارسال پیام", section: "تماس", url: "#contact", keywords: "تماس پیام فرم تماس ارتباط سوال پرسش", text: "ارسال پیام به دبیر از طریق فرم داخل سایت." },
    { id: "gallery-ferdowsi", title: "آرامگاه فردوسی، توس", section: "نگارخانه‌ی ادبی", url: "#gallery", keywords: "فردوسی آرامگاه فردوسی توس شاهنامه مشهد", text: "آرامگاه فردوسی در توس." },
    { id: "gallery-hafez", title: "حافظیه — آرامگاه حافظ، شیراز", section: "نگارخانه‌ی ادبی", url: "#gallery", keywords: "حافظ حافظیه شیراز دیوان حافظ غزل", text: "آرامگاه حافظ (حافظیه) در شیراز." },
    { id: "gallery-calligraphy", title: "خوشنویسی شکسته‌نستعلیق", section: "نگارخانه‌ی ادبی", url: "#gallery", keywords: "خوشنویسی نستعلیق شکسته‌نستعلیق طالقانی خط", text: "نمونه‌ی خوشنویسی شکسته‌نستعلیق، اثر عبدالمجید طالقانی." },
    { id: "gallery-poster", title: "پوستر هیربدِ واژه‌ها", section: "نگارخانه‌ی ادبی", url: "#home", keywords: "پوستر تصویر زمینه هیربد واژه‌ها حافظیه فردوسی مهدی خالقی", text: "پوستر سایت — هیربدِ واژه‌ها؛ ساخته‌ی طه عزیزی." }
  ];

  var index = FALLBACK_INDEX;
  fetch("content.json?v=5")
    .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
    .then(function (data) { if (data && data.entries && data.entries.length) index = data.entries; })
    .catch(function () { /* نمایه‌ی پشتیبان استفاده می‌شود */ });

  var input = document.getElementById("site-search");
  var box = document.getElementById("search-results");
  var searchStatus = document.getElementById("search-status");
  var activeIdx = -1;
  var debounceTimer = null;

  function normalize(s) {
    return (s || "")
      .replace(/[‌\u200c\u200f\u200e]/g, " ")
      .replace(/[آأإ]/g, "ا")
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/ؤ/g, "و")
      .replace(/ة/g, "ه")
      .toLowerCase()
      .trim();
  }
  function haystack(e) { return normalize([e.title, e.section, e.keywords, e.text].join(" ")); }
  function search(q) {
    var words = normalize(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return index
      .map(function (e) {
        var h = haystack(e);
        var score = 0;
        words.forEach(function (w) {
          if (normalize(e.title).indexOf(w) !== -1) score += 3;
          else if (normalize(e.keywords || "").indexOf(w) !== -1) score += 2;
          else if (h.indexOf(w) !== -1) score += 1;
        });
        return { entry: e, score: score };
      })
      .filter(function (r) { return r.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 8)
      .map(function (r) { return r.entry; });
  }
  function closeResults() {
    box.classList.remove("open");
    box.innerHTML = "";
    activeIdx = -1;
    input.setAttribute("aria-expanded", "false");
  }
  function goTo(entry) {
    closeResults();
    input.value = "";
    var el = document.querySelector(entry.url);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    if (entry.url && entry.url.charAt(0) === "#") {
      history.replaceState(null, "", entry.url);
    }
  }
  function render(results, q) {
    box.innerHTML = "";
    activeIdx = -1;
    var count = document.createElement("div");
    count.className = "search-count";
    count.textContent = results.length
      ? results.length.toLocaleString("fa-IR") + " نتیجه پیدا شد."
      : "نتیجه‌ای پیدا نشد.";
    box.appendChild(count);
    searchStatus.textContent = count.textContent;
    if (!results.length) {
      var empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "چیزی برای «" + q + "» پیدا نشد. واژه‌ی دیگری را امتحان کنید.";
      box.appendChild(empty);
    } else {
      results.forEach(function (e, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "search-result";
        b.setAttribute("role", "option");
        b.id = "search-opt-" + i;
        var t = document.createElement("span");
        t.textContent = e.title;
        var s = document.createElement("span");
        s.className = "sr-section";
        s.textContent = e.section;
        b.appendChild(t);
        b.appendChild(s);
        b.addEventListener("click", function () { goTo(e); });
        box.appendChild(b);
      });
    }
    box.classList.add("open");
    input.setAttribute("aria-expanded", "true");
  }

  input.addEventListener("input", function () {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () {
      var q = input.value.trim();
      if (q.length < 2) { closeResults(); return; }
      render(search(q), q);
    }, 250);
  });
  input.addEventListener("keydown", function (ev) {
    var items = box.querySelectorAll(".search-result");
    if (ev.key === "Escape") { closeResults(); input.blur(); return; }
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      if (!items.length) return;
      ev.preventDefault();
      items.forEach(function (it) { it.classList.remove("active"); it.removeAttribute("aria-selected"); });
      activeIdx = ev.key === "ArrowDown"
        ? (activeIdx + 1) % items.length
        : (activeIdx - 1 + items.length) % items.length;
      items[activeIdx].classList.add("active");
      items[activeIdx].setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", items[activeIdx].id);
      items[activeIdx].scrollIntoView({ block: "nearest" });
      return;
    }
    if (ev.key === "Enter") {
      ev.preventDefault();
      var q = input.value.trim();
      if (activeIdx >= 0 && items[activeIdx]) { items[activeIdx].click(); return; }
      var results = search(q);
      if (results.length) goTo(results[0]);
      else render([], q);
    }
  });
  document.addEventListener("click", function (ev) {
    if (!ev.target.closest(".search-box")) closeResults();
  });

  /* ---------- فال حافظ: دسته‌ی بر (shuffle deck) ---------- */
  /* نسخه‌ی پشتیبانِ ابیات — عین hafez.json؛ اگر خواندن آن ممکن نشد
     (مثلاً بازکردن مستقیم فایل با file://)، فال با همین داده کار می‌کند. */
  var FALLBACK_VERSES = [
    { ghazal: 1, line1: "الا یا ایها الساقی ادر کاسا و ناولها", line2: "که عشق آسان نمود اول ولی افتاد مشکل‌ها", url: "https://ganjoor.net/hafez/ghazal/sh1" },
    { ghazal: 2, line1: "صلاح کار کجا و من خراب کجا", line2: "ببین تفاوت ره کز کجاست تا به کجا", url: "https://ganjoor.net/hafez/ghazal/sh2" },
    { ghazal: 3, line1: "اگر آن ترک شیرازی به دست آرد دل ما را", line2: "به خال هندویش بخشم سمرقند و بخارا را", url: "https://ganjoor.net/hafez/ghazal/sh3" },
    { ghazal: 4, line1: "صبا به لطف بگو آن غزال رعنا را", line2: "که سر به کوه و بیابان تو داده‌ای ما را", url: "https://ganjoor.net/hafez/ghazal/sh4" },
    { ghazal: 5, line1: "دل می‌رود ز دستم صاحب‌دلان خدا را", line2: "دردا که راز پنهان خواهد شد آشکارا", url: "https://ganjoor.net/hafez/ghazal/sh5" },
    { ghazal: 6, line1: "به ملازمان سلطان که رساند این دعا را", line2: "که به شکر پادشاهی ز نظر مران گدا را", url: "https://ganjoor.net/hafez/ghazal/sh6" },
    { ghazal: 8, line1: "ساقیا برخیز و درده جام را", line2: "خاک بر سر کن غم ایام را", url: "https://ganjoor.net/hafez/ghazal/sh8" },
    { ghazal: 11, line1: "ساقی به نور باده برافروز جام ما", line2: "مطرب بگو که کار جهان شد به کام ما", url: "https://ganjoor.net/hafez/ghazal/sh11" },
    { ghazal: 279, line1: "خوشا شیراز و وضع بی‌مثالش", line2: "خداوندا نگه دار از زوالش", url: "https://ganjoor.net/hafez/ghazal/sh279" },
    { ghazal: 493, line1: "ای پادشه خوبان داد از غم تنهایی", line2: "دل بی تو به جان آمد وقت است که بازآیی", url: "https://ganjoor.net/hafez/ghazal/sh493" }
  ];

  var verses = FALLBACK_VERSES;
  var deck = [];
  var shownCount = 0;

  fetch("hafez.json?v=2")
    .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
    .then(function (data) { if (data && data.verses && data.verses.length === 10) verses = data.verses; })
    .catch(function () { /* ابیات پشتیبان استفاده می‌شوند */ });

  function shuffleDeck() {
    deck = verses.slice();
    shownCount = 0;
    for (var i = deck.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
    }
  }
  function faNum(n) { return n.toLocaleString("fa-IR"); }

  var falButton = document.getElementById("fal-button");
  var falVerse = document.getElementById("fal-verse");
  var falMeta = document.getElementById("fal-meta");
  var falNote = document.getElementById("fal-note");
  var falCount = document.getElementById("fal-count");

  function showVerse(v) {
    shownCount += 1;
    function paint() {
      falVerse.innerHTML = "";
      var l1 = document.createElement("p");
      l1.className = "verse-line";
      l1.textContent = v.line1;
      var l2 = document.createElement("p");
      l2.className = "verse-line";
      l2.textContent = v.line2;
      falVerse.appendChild(l1);
      falVerse.appendChild(l2);
      falMeta.innerHTML = "";
      var g = document.createTextNode("غزل شمارهٔ " + faNum(v.ghazal) + " — ");
      var a = document.createElement("a");
      a.href = v.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "خواندن غزل کامل در گنجور";
      falMeta.appendChild(g);
      falMeta.appendChild(a);
      falMeta.hidden = false;
      falNote.hidden = false;
      falCount.textContent = "بیت " + faNum(shownCount) + " از " + faNum(10) + " بیت این دسته";
      falCount.hidden = false;
      falButton.textContent = "یک بیت دیگر بگیرید";
      falVerse.classList.remove("is-changing");
    }
    if (reduceMotion) { paint(); return; }
    falVerse.classList.add("is-changing");
    setTimeout(paint, 250);
  }

  falButton.addEventListener("click", function () {
    if (!deck.length) shuffleDeck();
    showVerse(deck.pop());
  });

  /* ---------- فرم تماس ---------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var submitBtn = document.getElementById("cf-submit");
  var cfg = window.SITE_CONFIG || {};
  var endpoint = (cfg.FORM_ENDPOINT || "").trim();
  var endpointReady = endpoint && endpoint !== "FORMSPREE_ENDPOINT";

  var nameInput = document.getElementById("cf-name");
  var emailInput = document.getElementById("cf-email");
  var msgInput = document.getElementById("cf-message");

  function setError(inputEl, errEl, msg) {
    if (msg) {
      errEl.textContent = msg;
      errEl.hidden = false;
      inputEl.setAttribute("aria-invalid", "true");
    } else {
      errEl.textContent = "";
      errEl.hidden = true;
      inputEl.removeAttribute("aria-invalid");
    }
  }
  function validateName() {
    var ok = nameInput.value.trim().length > 0;
    setError(nameInput, document.getElementById("cf-name-err"), ok ? "" : "نام و نام خانوادگی را بنویسید.");
    return ok;
  }
  function validateEmail() {
    var v = emailInput.value.trim();
    var ok = !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    setError(emailInput, document.getElementById("cf-email-err"), ok ? "" : "نشانی ایمیل درست نیست.");
    return ok;
  }
  function validateMsg() {
    var ok = msgInput.value.trim().length > 0;
    setError(msgInput, document.getElementById("cf-message-err"), ok ? "" : "متن پیام را بنویسید.");
    return ok;
  }
  nameInput.addEventListener("blur", validateName);
  emailInput.addEventListener("blur", validateEmail);
  msgInput.addEventListener("blur", validateMsg);
  [nameInput, emailInput, msgInput].forEach(function (el) {
    el.addEventListener("input", function () {
      if (el.getAttribute("aria-invalid") === "true") {
        if (el === nameInput) validateName();
        if (el === emailInput) validateEmail();
        if (el === msgInput) validateMsg();
      }
    });
  });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var okName = validateName();
    var okEmail = validateEmail();
    var okMsg = validateMsg();
    if (!okName) { nameInput.focus(); return; }
    if (!okEmail) { emailInput.focus(); return; }
    if (!okMsg) { msgInput.focus(); return; }

    if (!endpointReady) {
      status.className = "form-status error";
      if (cfg.CONTACT_EMAIL) {
        status.innerHTML = "";
        status.appendChild(document.createTextNode("فرم تماس هنوز به سامانه‌ی پیام‌رسانی متصل نشده است؛ در عوض می‌توانید به "));
        var a = document.createElement("a");
        a.href = "mailto:" + cfg.CONTACT_EMAIL;
        a.textContent = cfg.CONTACT_EMAIL;
        status.appendChild(a);
        status.appendChild(document.createTextNode(" ایمیل بزنید."));
      } else {
        status.textContent = "فرم تماس هنوز به سامانه‌ی پیام‌رسانی متصل نشده است؛ به‌زودی فعال می‌شود.";
      }
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "در حال ارسال…";
    status.textContent = "در حال ارسال…";
    status.className = "form-status";
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ name: nameInput.value.trim(), email: emailInput.value.trim(), message: msgInput.value.trim() })
    })
      .then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        status.textContent = "پیام شما ارسال شد؛ سپاس از شما.";
        status.className = "form-status ok";
        form.reset();
      })
      .catch(function () {
        status.textContent = "ارسال پیام ممکن نشد؛ لطفاً دوباره تلاش کنید.";
        status.className = "form-status error";
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "ارسال پیام";
      });
  });
})();
