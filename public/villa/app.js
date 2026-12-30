(function () {
  "use strict";
  var cfg = window.HESTIA || {}, live = /(^|\.)hsios\.in$/.test(location.hostname), labels = cfg.googleAdsLabels || {};
  var $ = function (s) { return document.querySelector(s); };
  var WA = "https://wa.me/918010234802?text=";

  /* ---- Google and Meta tags: loaded only when an ID is set in config.js ---- */
  function load(src) { var s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var gid = live && (cfg.ga4Id || cfg.googleAdsId); // tags run on hsios.in only, so previews never count
  if (gid) {
    gtag("js", new Date());
    if (cfg.ga4Id) gtag("config", cfg.ga4Id);
    if (cfg.googleAdsId) gtag("config", cfg.googleAdsId);
    load("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gid));
  }
  if (live && cfg.metaPixelId) {
    var q = window.fbq = window._fbq = function () { q.callMethod ? q.callMethod.apply(q, arguments) : q.queue.push(arguments); };
    q.push = q; q.loaded = true; q.version = "2.0"; q.queue = [];
    load("https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", String(cfg.metaPixelId)); window.fbq("track", "PageView");
  }
  // kind: form | whatsapp | call | email. Never sends names, numbers or answers.
  function track(kind, id) {
    // Under ₹50 lakh: counted on its own, not as a lead, so ads do not learn to find more of them.
    if (kind === "small_form") { if (gid) gtag("event", "small_project_enquiry", { transport_type: "beacon" }); return; }
    if (gid) {
      gtag("event", "generate_lead", { method: kind, transport_type: "beacon" });
      if (cfg.googleAdsId && labels[kind]) gtag("event", "conversion", { send_to: cfg.googleAdsId + "/" + labels[kind], transaction_id: id || "" });
    }
    if (window.fbq) kind === "form" ? window.fbq("track", "Lead", {}, { eventID: id }) : window.fbq("track", "Contact");
  }
  var sent = false;
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    var h = a.getAttribute("href");
    if (/^tel:/.test(h)) track("call");
    else if (/^mailto:/.test(h)) track("email");
    else if (/^https:\/\/wa\.me\//.test(h) && !sent) track("whatsapp"); // a sent form is already counted
  }, true);

  /* ---- which ad brought this visitor ---- */
  var source = {}, params = new URLSearchParams(location.search);
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"].forEach(function (k) {
    if (params.get(k)) source[k] = params.get(k).slice(0, 200);
  });

  /* ---- enquiry form ---- */
  var form = $("#lead"), low = $("#low"), next = $("#next"), send = $("#send"), failed = $("#failed");
  var steps = form.querySelectorAll(".step");
  var leadId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2);

  function value(n) { return (new FormData(form).get(n) || "").toString().trim(); }
  function phoneOf(raw) { // returns +<digits> or ""
    var plus = /^\s*(\+|00)/.test(raw), d = raw.replace(/\D/g, "");
    if (plus) { d = d.replace(/^00/, ""); if (/^91/.test(d)) return /^91[6-9]\d{9}$/.test(d) ? "+" + d : ""; return /^[1-9]\d{7,14}$/.test(d) ? "+" + d : ""; }
    d = d.replace(/^0(?=\d{10}$)/, "").replace(/^91(?=[6-9]\d{9}$)/, "");
    return /^[6-9]\d{9}$/.test(d) ? "+91" + d : "";
  }
  function valid(n) { return n === "phone" ? !!phoneOf(value(n)) : !!value(n); }
  function mark(box, ctl, msg) {
    var old = box.querySelector(".err"); if (old) old.remove();
    box.classList.toggle("bad", !!msg);
    if (!msg) { ctl.removeAttribute("aria-describedby"); ctl.removeAttribute("aria-invalid"); return; }
    var p = document.createElement("p"); p.className = "err"; p.id = "err-" + ctl.id; p.textContent = msg; box.appendChild(p);
    ctl.setAttribute("aria-describedby", p.id); ctl.setAttribute("aria-invalid", "true");
  }
  function check() { // name and phone
    var first = null;
    form.querySelectorAll(".field").forEach(function (box) {
      var ctl = box.querySelector("input"), ok = valid(ctl.name);
      mark(box, ctl, ok ? "" : ctl.dataset.msg);
      if (!ok && !first) first = ctl;
    });
    if (first) first.focus();
    return !first;
  }
  // One question per step. A tap answers and moves on; keyboard users get a Continue button.
  var cur = 0, last = steps.length - 1, moving = 0;
  function refresh() {
    var r = steps[cur].querySelector("input[type=radio]:checked");
    low.hidden = !(r && r.hasAttribute("data-low")); next.hidden = !r;
    return !!r; // free to go on
  }
  // Under ₹50 lakh: still welcome to enquire, after reading the note. The team reviews these.
  function small() { return !!form.querySelector("input[data-low]:checked"); }
  function sendLabel() { return small() ? "Send my enquiry" : "Book a private consultation"; }
  function show(n) {
    clearTimeout(moving); cur = n;
    steps.forEach(function (s, i) { s.hidden = i !== n; });
    failed.hidden = true; $("#back").hidden = !n; refresh(); if (n === last) { low.hidden = true; send.textContent = sendLabel(); }
    $("#count").textContent = "Step " + (n + 1) + " of " + steps.length; $("#fill").style.width = (n + 1) / steps.length * 100 + "%";
    steps[n].querySelector("h2").focus({ preventScroll: true });
    if ($("#enquire").getBoundingClientRect().top < 0) $("#enquire").scrollIntoView();
  }
  form.addEventListener("change", function (e) {
    if (e.target.type === "radio") refresh();
    var box = e.target.closest(".field.bad");
    if (box && valid(e.target.name)) mark(box, e.target, "");
  });
  // Clear a fixed error while typing. On "change" alone it clears as the button is pressed, the button moves, and the tap is lost.
  form.addEventListener("input", function (e) {
    var box = e.target.closest(".field.bad");
    if (box && valid(e.target.name)) mark(box, e.target, "");
  });
  form.addEventListener("click", function (e) {
    if (e.target.type !== "radio" || !e.detail) return; // arrow keys only select
    clearTimeout(moving);
    if (refresh() && low.hidden) { var to = cur + 1; moving = setTimeout(function () { show(to); }, 220); }
  });
  next.addEventListener("click", function () { if (refresh()) show(cur + 1); });
  $("#back").addEventListener("click", function () { show(cur - 1); });

  function waLink(prefix) { // home details only; the visitor sends it themselves
    return WA + encodeURIComponent(prefix + "\nLocation: " + value("location") + "\nStage: " + value("stage") + "\nDrawings: " + value("drawings") + "\nBudget: " + value("budget"));
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (cur < last) { next.click(); return; } // Enter pressed on a question
    if (send.disabled || !check()) return;
    var data = { id: leadId, name: value("name"), phone: phoneOf(value("phone")), location: value("location"), stage: value("stage"), drawings: value("drawings"),
      budget: value("budget"), company_site: value("company_site"), page: location.pathname, source: source };
    send.disabled = true; send.textContent = "Sending your request"; failed.hidden = true;
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 20000);
    var post = cfg.leadEndpoint
      ? fetch(cfg.leadEndpoint, { method: "POST", body: JSON.stringify(data), signal: stop.signal }).then(function (r) { return r.json(); })
      : Promise.reject(new Error("leadEndpoint is empty in config.js"));
    post.then(function (r) {
      if (!r || !r.ok) throw new Error((r && r.error) || "not saved");
      sent = true; track(small() ? "small_form" : "form", leadId);
      var done = small() ? "#done-low" : "#done";
      form.hidden = true; $(done + " .wa").href = waLink(small() ? "Hi Hestia, I just sent an enquiry. Here are my drawings." : "Hi Hestia, I just booked a consultation. Here are my drawings.");
      $(done).hidden = false; $(done + " h2").focus({ preventScroll: true }); $("#enquire").scrollIntoView({ block: "nearest" });
    }).catch(function (err) {
      if (window.console) console.warn("Enquiry not sent:", err.message);
      failed.querySelector(".wa").href = waLink("Hi Hestia, I'd like to book a private consultation.");
      failed.hidden = false;
    }).then(function () { clearTimeout(timer); send.disabled = false; send.textContent = sendLabel(); });
  });

  /* ---- project stages ---- */
  var li = function (a, b, c) { return "<li><span>" + a + "</span><em" + (c ? ' class="' + c + '"' : "") + ">" + b + "</em></li>"; };
  var img = function (n, alt) { return '<img src="/villa/img/' + n + '-640.webp" width="640" height="427" alt="' + alt + '">'; };
  var views = [
    ["Your brief", "Week 2", img("p-living", "Living room") + '<ul class="rows">' + li("Site visit", "Done", "ok") + li("Rooms and scope", "Agreed", "ok") + li("Budget and timeline", "Agreed", "ok") + li("Project brief", "Signed", "ok") + "</ul>"],
    ["Bill of quantities", "Week 5", '<ul class="rows">' + li("Civil and flooring", "₹24.6 L") + li("Bespoke joinery", "₹31.2 L") + li("Electrical and lighting", "₹14.8 L") + li("Plumbing and baths", "₹12.4 L") + li("Air conditioning", "₹11.0 L") + li("Ceilings and finishing", "₹18.0 L") + li("<b>Total for approval</b>", "₹112.0 L") + "</ul>"],
    ["Orders", "Week 7", '<ul class="rows">' + li("Italian marble, living", "On site", "ok") + li("Marine ply and hardware", "On site", "ok") + li("Bath fittings", "Due 12 May", "wait") + li("Air conditioning units", "Due 18 May", "wait") + li("Door and window glass", "Due 21 May", "wait") + li("Decorative lights", "Due 30 May", "wait") + "</ul>"],
    ["Today on site", "Week 16", img("p-suite", "Bedroom") + '<ul class="rows">' + li("New photos, master suite", "4") + li("Spent of ₹112.0 L", "₹68.4 L") + '</ul><div class="meter"><i style="width:61%"></i></div><ul class="rows">' + li("Waterproofing check", "Passed", "ok") + li("Vanity upgrade", "Approve ₹1.85 L", "wait") + "</ul>"],
    ["Handover", "Week 24", img("p-dining", "Dining table") + '<ul class="rows">' + li("Snags closed", "46 of 46", "ok") + li("Warranties", "21") + li("Drawings", "38") + li("Vendor contacts", "14") + li("Final sign-off", "Complete", "ok") + "</ul>"]
  ];
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[role=tab]")), view = $("#view");
  function pick(i, focus) {
    tabs.forEach(function (t, j) { t.setAttribute("aria-selected", String(i === j)); t.tabIndex = i === j ? 0 : -1; });
    view.setAttribute("aria-labelledby", tabs[i].id);
    view.innerHTML = '<div class="screen"><header>' + views[i][0] + "<span>" + views[i][1] + "</span></header>" + views[i][2] + '<p class="fine">Example project with illustrative figures.</p></div>';
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () {
      pick(i);
      if (view.getBoundingClientRect().top > innerHeight * 0.5) view.scrollIntoView({ block: "center" }); // phones: the preview sits below the list
    });
    t.addEventListener("keydown", function (e) {
      var to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return; e.preventDefault(); pick((to + tabs.length) % tabs.length, true);
    });
  });
  // "Work on site" is already in index.html, so the preview shows even if this script fails to load

  /* ---- phone bottom bar: shown once the hero is passed, hidden while the form is on screen ---- */
  var bar = $(".bar"), formSeen = false, heroSeen = true;
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.target.id === "enquire") formSeen = e.isIntersecting; else heroSeen = e.isIntersecting; });
      bar.hidden = formSeen || heroSeen;
    });
    io.observe($("#enquire")); io.observe($(".hero-text"));
  }
})();
