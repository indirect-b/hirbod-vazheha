/* هیربدِ واژه‌ها — جستجوی سمت‌کاربر + فرم تماس (بدون بک‌اند) */
(function () {
  "use strict";

  /* نسخه‌ی پشتیبانِ نمایه‌ی جستجو؛ اگر خواندن content.json ممکن نشد
     (مثلاً بازکردن مستقیم فایل با file://)، جستجو با همین داده کار می‌کند. */
  var FALLBACK_INDEX = [
    { id: "home",      title: "خانه — هیربدِ واژه‌ها",        section: "خانه",          url: "#home",      keywords: "خانه معرفی خوش‌آمد هیربد واژه‌ها مهدی خالقی", text: "خانه‌ی مجازی کلاس ادبیات؛ درس‌گفتارها، جزوه‌ها، نمونه‌سؤال‌ها و نوشته‌هایی درباره‌ی زبان و ادبیات فارسی." },
    { id: "about",     title: "درباره من — مهدی خالقی",      section: "درباره من",     url: "#about",     keywords: "درباره معرفی دبیر مهدی خالقی دبیر ادبیات عکس نورالهدی کهریزک باقرشهر شهرری پردیس شهید مفتح فرهور کارشناسی ارشد رتبه اول آموزش و پرورش ۱۳۹۸", text: "مهدی خالقی، دبیر تخصصی ادبیات و علوم و فنون ادبی؛ سابقه تدریس رسمی از ۱۳۹۸؛ دبیرستان نورالهدی کهریزک؛ دانشجوی کارشناسی ارشد آموزش زبان و ادبیات فارسی؛ دبیر پیشین انجمن ادبیات پردیس شهید مفتح شهرری؛ مدیر مسئول و سردبیر نشریه فرهور؛ رتبه اول علمی کارشناسی با معدل ۱۸/۵۷." },
    { id: "lessons",   title: "درس‌ها",                       section: "درس‌ها",        url: "#lessons",   keywords: "درس درس‌گفتار ادبیات فارسی تدریس کلاس خوانش متن", text: "درس‌گفتارهای ادبیات فارسی — از کلاس تا خوانش متن." },
    { id: "handouts",  title: "جزوه‌ها",                      section: "جزوه‌ها",       url: "#handouts",  keywords: "جزوه جزوه‌ها خلاصه دست‌نویس مباحث ادبیات", text: "جزوه‌های درسی و خلاصه‌ی مباحث ادبیات." },
    { id: "questions", title: "نمونه سوال‌ها",                section: "نمونه سوال‌ها", url: "#questions", keywords: "نمونه سوال نمونه سؤال امتحان تمرین آمادگی آزمون", text: "نمونه‌سؤال‌های امتحانی برای تمرین و آمادگی." },
    { id: "blog",      title: "بلاگ",                         section: "بلاگ",          url: "#blog",      keywords: "بلاگ نوشته نقد خوانش مقاله ادبیات", text: "نوشته‌ها، نقدها و خوانش‌هایی درباره‌ی ادبیات فارسی." },
    { id: "papers",    title: "مقالات و ارائه‌ها",            section: "مقالات و ارائه‌ها", url: "#papers", keywords: "مقاله ارائه پژوهش همایش کنفرانس هدایت کافکا سعدی حافظ خاقانی بوف کور گوتیک فرهور", text: "مقالات و ارائه‌های پژوهشی مهدی خالقی در همایش‌ها و کنفرانس‌های ادبیات فارسی." },
    { id: "paper-1",   title: "بررسی تطبیقی فضای گوتیک در بوف کور صادق هدایت و الجزار حسن الجندی", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "بوف کور صادق هدایت گوتیک حسن الجندی الجزار فضای گوتیک تطبیقی همایش بین‌المللی دانشجویان ادبیات تاریخ مطالعات فرهنگی ۱۴۰۴ 1404", text: "چهارمین همایش بین‌المللی دانشجویان ادبیات، تاریخ و مطالعات فرهنگی — ۱۴۰۴." },
    { id: "paper-2",   title: "بررسی قشربندی اجتماعی و شخصیت‌ها در آثار صادق هدایت و فرانتس کافکا", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "قشربندی اجتماعی صادق هدایت فرانتس کافکا کافکا شخصیت کنفرانس ملی نوآوری و تحقیق در فرهنگ زبان ادبیات فارسی ۱۴۰۳ 1403", text: "پنجمین کنفرانس ملی نوآوری و تحقیق در فرهنگ، زبان و ادبیات فارسی — ۱۴۰۳." },
    { id: "paper-3",   title: "بررسی مولفه‌های فرمالیستی در بوستان سعدی", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "فرمالیست فرمالیستی بوستان سعدی سعدی بوستان کنفرانس سراسری مطالعات یافته‌های نوین فرهنگ تاریخ ادبیات ایران ۱۴۰۱ 1401", text: "دومین کنفرانس سراسری مطالعات و یافته‌های نوین در حوزه فرهنگ، تاریخ و ادبیات ایران — ۱۴۰۱." },
    { id: "paper-4",   title: "بررسی فضای گوتیک مجموعه داستان «سایه روشن» صادق هدایت", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "گوتیک سایه روشن صادق هدایت هدایت مجموعه داستان همایش ملی متن‌پژوهی ادبی هنر ادبیات عرفانی ۱۴۰۱ 1401", text: "یازدهمین همایش ملی متن‌پژوهی ادبی، هنر و ادبیات عرفانی — ۱۴۰۱." },
    { id: "paper-5",   title: "طنز اجتماعی در آثار سعدی و ملک‌الشعرای بهار", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "طنز اجتماعی سعدی ملک‌الشعرای بهار بهار طنز کنفرانس بین‌المللی زبان ادبیات تاریخ تمدن ۱۴۰۱ 1401", text: "هشتمین کنفرانس بین‌المللی زبان، ادبیات، تاریخ و تمدن — ۱۴۰۱." },
    { id: "paper-6",   title: "بررسی تقویت مهارت خواندن در اشعار خاقانی شروانی", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "مهارت خواندن خاقانی شروانی خاقانی شروانی همایش ملی دانش آموزش محتوا PCK آموزش زبان ادبیات فارسی ۱۴۰۴ 1404", text: "ششمین همایش ملی دانش آموزش محتوا (PCK) در رشته آموزش زبان و ادبیات فارسی — ۱۴۰۴." },
    { id: "paper-7",   title: "بررسی روان‌شناسی شفقت گیلبرت در غزلیات حافظ", section: "مقالات و ارائه‌ها", url: "#papers", keywords: "روان‌شناسی شفقت گیلبرت شفقت غزلیات حافظ حافظ غزل علی‌اکبر کمالی‌نهاد محمدجواد سلطانی‌منش کمالی‌نهاد سلطانی‌منش همایش ملی دانش آموزش محتوا PCK آموزش زبان ادبیات فارسی ۱۴۰۲ 1402", text: "چهارمین همایش ملی دانش آموزش محتوا (PCK) در رشته آموزش زبان و ادبیات فارسی — ۱۴۰۲. با علی‌اکبر کمالی‌نهاد و محمدجواد سلطانی‌منش." },
    { id: "contact",   title: "تماس — ارسال پیام",            section: "تماس",          url: "#contact",   keywords: "تماس پیام فرم تماس ارتباط سوال پرسش", text: "ارسال پیام به دبیر از طریق فرم داخل سایت." },
    { id: "gallery-ferdowsi",    title: "آرامگاه فردوسی، توس",       section: "نگارخانه‌ی ادبی", url: "#about", keywords: "فردوسی آرامگاه فردوسی توس شاهنامه مشهد", text: "آرامگاه فردوسی در توس." },
    { id: "gallery-hafez",       title: "حافظیه — آرامگاه حافظ، شیراز", section: "نگارخانه‌ی ادبی", url: "#about", keywords: "حافظ حافظیه شیراز دیوان حافظ غزل", text: "آرامگاه حافظ (حافظیه) در شیراز." },
    { id: "gallery-calligraphy", title: "خوشنویسی شکسته‌نستعلیق",     section: "نگارخانه‌ی ادبی", url: "#about", keywords: "خوشنویسی نستعلیق شکسته‌نستعلیق طالقانی خط", text: "نمونه‌ی خوشنویسی شکسته‌نستعلیق، اثر عبدالمجید طالقانی." },
    { id: "gallery-poster",       title: "پوستر هیربدِ واژه‌ها",         section: "نگارخانه‌ی ادبی", url: "#home",  keywords: "پوستر تصویر زمینه هیربد واژه‌ها حافظیه فردوسی مهدی خالقی", text: "پوستر سایت — هیربدِ واژه‌ها؛ ساخته‌ی طه عزیزی." }
  ];

  var index = FALLBACK_INDEX;

  fetch("content.json")
    .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
    .then(function (data) { if (data && data.entries && data.entries.length) index = data.entries; })
    .catch(function () { /* نمایه‌ی پشتیبان استفاده می‌شود */ });

  /* ---------- جستجو ---------- */
  var input = document.getElementById("site-search");
  var box = document.getElementById("search-results");
  var activeIdx = -1;

  function normalize(s) {
    return (s || "")
      .replace(/[‌\u200c\u200f\u200e]/g, " ")
      .replace(/[آأإ]/g, "ا")
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/ؤ/g, "و")
      .replace(/ة/g, "ه")
      .replace(/‌/g, " ")
      .toLowerCase()
      .trim();
  }

  function haystack(e) {
    return normalize([e.title, e.section, e.keywords, e.text].join(" "));
  }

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
  }

  function goTo(entry) {
    closeResults();
    input.value = "";
    var el = document.querySelector(entry.url);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.classList.remove("flash");
      void el.offsetWidth; /* راه‌اندازی دوباره‌ی انیمیشن */
      el.classList.add("flash");
    }
  }

  function render(results, q) {
    box.innerHTML = "";
    activeIdx = -1;
    if (!results.length) {
      var empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "چیزی برای «" + q + "» پیدا نشد.";
      box.appendChild(empty);
    } else {
      results.forEach(function (e) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "search-result";
        b.setAttribute("role", "option");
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
  }

  input.addEventListener("input", function () {
    var q = input.value.trim();
    if (q.length < 2) { closeResults(); return; }
    render(search(q), q);
  });

  input.addEventListener("keydown", function (ev) {
    var items = box.querySelectorAll(".search-result");
    if (ev.key === "Escape") { closeResults(); input.blur(); return; }
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      if (!items.length) return;
      ev.preventDefault();
      items.forEach(function (it) { it.classList.remove("active"); });
      activeIdx = ev.key === "ArrowDown"
        ? (activeIdx + 1) % items.length
        : (activeIdx - 1 + items.length) % items.length;
      items[activeIdx].classList.add("active");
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

  /* ---------- فرم تماس ---------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var cfg = window.SITE_CONFIG || {};
  var endpoint = (cfg.FORM_ENDPOINT || "").trim();
  var endpointReady = endpoint && endpoint !== "FORMSPREE_ENDPOINT";

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = document.getElementById("cf-name").value.trim();
    var email = document.getElementById("cf-email").value.trim();
    var message = document.getElementById("cf-message").value.trim();
    if (!name || !message) {
      status.textContent = "لطفاً نام و پیام را کامل کنید.";
      status.className = "form-status error";
      return;
    }
    if (!endpointReady) {
      status.className = "form-status error";
      if (cfg.CONTACT_EMAIL) {
        status.innerHTML = "";
        var t1 = document.createTextNode("فرم تماس هنوز به سامانه‌ی پیام‌رسانی متصل نشده است؛ در عوض می‌توانید به ");
        var a = document.createElement("a");
        a.href = "mailto:" + cfg.CONTACT_EMAIL;
        a.textContent = cfg.CONTACT_EMAIL;
        var t2 = document.createTextNode(" ایمیل بزنید.");
        status.appendChild(t1); status.appendChild(a); status.appendChild(t2);
      } else {
        status.textContent = "فرم تماس هنوز به سامانه‌ی پیام‌رسانی متصل نشده است؛ به‌زودی فعال می‌شود.";
      }
      return;
    }
    status.textContent = "در حال ارسال…";
    status.className = "form-status";
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ name: name, email: email, message: message })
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
      });
  });
})();
