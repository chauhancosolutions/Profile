(function () {
  "use strict";

  /* ---------- 1. Details: change things here only ---------- */
  var CONFIG = {
    cardUrl: "https://chauhancosolutions.github.io/Profile/",
    site: "https://chauhan-co-solutions.pages.dev", // change when the main site gets its own domain
    phone: "+919427004202",
    phoneShow: "+91 94270 04202",
    whatsapp: "919427004202",
    email: "chauhan.co.solutions@gmail.com",
    address: "Office 104, First Floor, Dolly Complex, Mahadev Faliya Road, Katargam, Surat – 395004, Gujarat, India",
    directions: "https://maps.app.goo.gl/cxwma3hxj6entrEy9",
    logo: "images/logo-card.webp",
    social: [
      { label: "Instagram", icon: "ig", url: "https://www.instagram.com/chauhanco_solutions" },
      { label: "Facebook", icon: "fb", url: "https://www.facebook.com/profile.php?id=61584363341369" },
      { label: "LinkedIn", icon: "in", url: "https://www.linkedin.com/company/chauhan-co-solutions/" },
      { label: "X", icon: "x", url: "https://x.com/Gaurav__9924" }
    ],
    services: [
      { slug: "pan-card-individual", icon: "user", en: ["PAN Card (Individual)", "PAN application for individuals"], hi: ["पैन कार्ड (व्यक्तिगत)", "व्यक्तियों के लिए पैन आवेदन"], gu: ["પાન કાર્ડ (વ્યક્તિગત)", "વ્યક્તિઓ માટે પાન અરજી"] },
      { slug: "pan-card-partnership-firm", icon: "building", en: ["PAN Card (Partnership Firm)", "PAN application for firms"], hi: ["पैन कार्ड (पार्टनरशिप फर्म)", "फर्म के लिए पैन आवेदन"], gu: ["પાન કાર્ડ (ભાગીદારી પેઢી)", "પેઢી માટે પાન અરજી"] },
      { slug: "gst-registration-proprietorship", icon: "receipt", en: ["GST Registration (Proprietorship)", "GST registration for proprietors"], hi: ["GST रजिस्ट्रेशन (प्रोपराइटरशिप)", "प्रोपराइटर के लिए GST रजिस्ट्रेशन"], gu: ["GST રજિસ્ટ્રેશન (પ્રોપ્રાઇટરશિપ)", "પ્રોપ્રાઇટર માટે GST રજિસ્ટ્રેશન"] },
      { slug: "gst-registration-partnership-firm", icon: "shield", en: ["GST Registration (Partnership Firm)", "GST registration for firms"], hi: ["GST रजिस्ट्रेशन (पार्टनरशिप फर्म)", "फर्म के लिए GST रजिस्ट्रेशन"], gu: ["GST રજિસ્ટ્રેશન (ભાગીદારી પેઢી)", "પેઢી માટે GST રજિસ્ટ્રેશન"] },
      { slug: "gst-return-filing", icon: "calendar", en: ["GST Return Filing", "Regular GST return filing"], hi: ["GST रिटर्न फाइलिंग", "नियमित GST रिटर्न फाइलिंग"], gu: ["GST રિટર્ન ફાઇલિંગ", "નિયમિત GST રિટર્ન ફાઇલિંગ"] },
      { slug: "msme-udyam-registration", icon: "badge", en: ["MSME Udyam Registration", "Udyam registration for your business"], hi: ["MSME उद्यम रजिस्ट्रेशन", "आपके बिज़नेस का उद्यम रजिस्ट्रेशन"], gu: ["MSME ઉદ્યમ રજિસ્ટ્રેશન", "તમારા બિઝનેસનું ઉદ્યમ રજિસ્ટ્રેશન"] },
      { slug: "accounting-bookkeeping", icon: "calc", en: ["Accounting & Bookkeeping", "Books, records and reports"], hi: ["अकाउंटिंग और बुककीपिंग", "बही-खाते, रिकॉर्ड और रिपोर्ट"], gu: ["એકાઉન્ટિંગ અને બુકકીપિંગ", "ચોપડા, રેકોર્ડ અને રિપોર્ટ"] }
    ]
  };

  var PREFIX = { en: "", hi: "/hi", gu: "/gu" };

  /* ---------- 2. Text in three languages ---------- */
  var I18N = {
    en: {
      tagline: "Your Complete GST & Accounting Partner", role: "Founder",
      themeToLight: "Switch to light mode", themeToDark: "Switch to dark mode",
      call: "Call", whatsapp: "WhatsApp", email: "Email", save: "Save contact",
      aboutTitle: "About us",
      about: "Chauhan & Co. Solutions is a Surat-based firm that helps individuals and businesses with PAN, GST, MSME registration and accounting. Send your documents on WhatsApp and we handle the rest.",
      servicesTitle: "Our services", view: "View details", visit: "Visit website", enquire: "Enquire now",
      officeTitle: "Our office", directions: "Get directions", followTitle: "Follow us",
      qrTitle: "Scan to open this card", qrText: "Show or share this QR so anyone can open the card.",
      qrLogo: "With logo", qrPlain: "Plain", qrDownload: "Download QR", qrShare: "Share QR",
      shareTitle: "Share this card", share: "Share", shareWa: "WhatsApp", copy: "Copy link",
      copied: "Link copied", saved: "Contact file downloaded", quick: "Quick contact",
      rights: "All rights reserved.", fab: "Chat on WhatsApp",
      shareText: "Chauhan & Co. Solutions digital visiting card"
    },
    hi: {
      tagline: "आपका संपूर्ण GST और अकाउंटिंग पार्टनर", role: "संस्थापक",
      themeToLight: "लाइट मोड पर जाएँ", themeToDark: "डार्क मोड पर जाएँ",
      call: "कॉल", whatsapp: "WhatsApp", email: "ईमेल", save: "संपर्क सेव करें",
      aboutTitle: "हमारे बारे में",
      about: "Chauhan & Co. Solutions सूरत की एक फर्म है जो व्यक्तियों और बिज़नेस को पैन, GST, MSME रजिस्ट्रेशन और अकाउंटिंग में मदद करती है। अपने दस्तावेज़ WhatsApp पर भेजिए, बाकी हम संभालते हैं।",
      servicesTitle: "हमारी सेवाएँ", view: "विवरण देखें", visit: "वेबसाइट देखें", enquire: "पूछताछ करें",
      officeTitle: "हमारा ऑफिस", directions: "रास्ता देखें", followTitle: "हमें फ़ॉलो करें",
      qrTitle: "इस कार्ड को खोलने के लिए स्कैन करें", qrText: "इस QR को दिखाइए या शेयर कीजिए, कोई भी कार्ड खोल सकता है।",
      qrLogo: "लोगो के साथ", qrPlain: "सादा", qrDownload: "QR डाउनलोड करें", qrShare: "QR शेयर करें",
      shareTitle: "इस कार्ड को शेयर करें", share: "शेयर", shareWa: "WhatsApp", copy: "लिंक कॉपी करें",
      copied: "लिंक कॉपी हो गया", saved: "संपर्क फ़ाइल डाउनलोड हो गई", quick: "तुरंत संपर्क",
      rights: "सर्वाधिकार सुरक्षित।", fab: "WhatsApp पर चैट करें",
      shareText: "Chauhan & Co. Solutions का डिजिटल विज़िटिंग कार्ड"
    },
    gu: {
      tagline: "તમારા સંપૂર્ણ GST અને એકાઉન્ટિંગ ભાગીદાર", role: "સ્થાપક",
      themeToLight: "લાઇટ મોડ પર જાઓ", themeToDark: "ડાર્ક મોડ પર જાઓ",
      call: "કૉલ", whatsapp: "WhatsApp", email: "ઇમેઇલ", save: "સંપર્ક સેવ કરો",
      aboutTitle: "અમારા વિશે",
      about: "Chauhan & Co. Solutions સુરતની એક ફર્મ છે જે વ્યક્તિઓ અને બિઝનેસને પાન, GST, MSME રજિસ્ટ્રેશન અને એકાઉન્ટિંગમાં મદદ કરે છે. તમારા દસ્તાવેજો WhatsApp પર મોકલો, બાકીનું અમે સંભાળીએ છીએ.",
      servicesTitle: "અમારી સેવાઓ", view: "વિગત જુઓ", visit: "વેબસાઇટ જુઓ", enquire: "પૂછપરછ કરો",
      officeTitle: "અમારી ઑફિસ", directions: "રસ્તો જુઓ", followTitle: "અમને ફૉલો કરો",
      qrTitle: "આ કાર્ડ ખોલવા સ્કેન કરો", qrText: "આ QR બતાવો કે શેર કરો, કોઈ પણ કાર્ડ ખોલી શકે છે.",
      qrLogo: "લોગો સાથે", qrPlain: "સાદું", qrDownload: "QR ડાઉનલોડ કરો", qrShare: "QR શેર કરો",
      shareTitle: "આ કાર્ડ શેર કરો", share: "શેર", shareWa: "WhatsApp", copy: "લિંક કૉપિ કરો",
      copied: "લિંક કૉપિ થઈ ગઈ", saved: "સંપર્ક ફાઇલ ડાઉનલોડ થઈ", quick: "તાત્કાલિક સંપર્ક",
      rights: "સર્વ અધિકાર સુરક્ષિત.", fab: "WhatsApp પર ચેટ કરો",
      shareText: "Chauhan & Co. Solutions નું ડિજિટલ વિઝિટિંગ કાર્ડ"
    }
  };

  var ICONS = {
    call: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    wa: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    save: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M19 8v6M16 11h6"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    download: '<path d="M12 3v12M7 11l5 5 5-5M4 20h16"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
    fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    "in": '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    x: '<path fill="currentColor" stroke="none" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18M9 15l2 2 4-4"/>',
    badge: '<circle cx="12" cy="9" r="6"/><path d="M8 14l-1 7 5-3 5 3-1-7"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M8 16h2M12 16h2"/>'
  };

  /* ---------- 3. QR code (checked: it scans to https://chauhancosolutions.github.io/Profile/) ---------- */
  var QR_SIZE = 41;
  var QR_ROWS = [
    "fe486d243f8",
    "82400103a08",
    "babd1b112e8",
    "baacc21aae8",
    "ba31536d2e8",
    "827b92c2a08",
    "feaaaaaabf8",
    "003b0939800",
    "1b7a981c060",
    "cde332f7188",
    "ef8ff730530",
    "a407da8de50",
    "e7ba7920f00",
    "c1b9adc35e8",
    "ef27f356728",
    "d8cccb4b568",
    "ae308891400",
    "e4ed5012ca0",
    "a78353711e8",
    "acdd14460a8",
    "82a2d4c82a0",
    "e1324c97540",
    "ee914ab6f00",
    "a01b7616e78",
    "cb50c8e9b60",
    "e4262d5eaa8",
    "f71cee95858",
    "ec0f93c30f8",
    "d2aa9db1340",
    "8c93c3202f0",
    "fb757fc9408",
    "f19053f9ab0",
    "c283e76dfb0",
    "00de52528e0",
    "fed0c4d7ae0",
    "826755948d8",
    "ba89a2dffd8",
    "baceb010168",
    "ba548b72d98",
    "8233f7596a8",
    "fe61fc998e0"
  ];

  /*QRPATH_START*/
  function qrPath(rows, size, quiet) {
    var d = "";
    for (var r = 0; r < size; r++) {
      var c = 0;
      while (c < size) {
        if ((parseInt(rows[r].charAt(c >> 2), 16) >> (3 - (c & 3))) & 1) {
          var start = c;
          while (c < size && ((parseInt(rows[r].charAt(c >> 2), 16) >> (3 - (c & 3))) & 1)) c++;
          d += "M" + (start + quiet) + " " + (r + quiet) + "h" + (c - start) + "v1h-" + (c - start) + "z";
        } else {
          c++;
        }
      }
    }
    return d;
  }
  /*QRPATH_END*/

  /* ---------- 4. Helpers ---------- */
  var QUIET = 4;
  var TOTAL = QR_SIZE + QUIET * 2;
  var state = { lang: "en", theme: "dark", logo: true };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function icon(name, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || ""; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var toastTimer;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  /* ---------- 5. Rendering ---------- */
  function renderServices() {
    $("#services").innerHTML = CONFIG.services.map(function (s) {
      var pair = s[state.lang] || s.en;
      var href = CONFIG.site + PREFIX[state.lang] + "/services/" + s.slug + "/";
      return '<li><a class="glass sv" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="ico">' + icon(s.icon, 22) + "</span>" +
        "<b>" + esc(pair[0]) + '</b><span class="mu">' + esc(pair[1]) + "</span>" +
        '<span class="more">' + esc(t("view")) + " →</span></a></li>";
    }).join("");
  }

  function renderSocial() {
    $("#social").innerHTML = CONFIG.social.filter(function (s) { return s.url; }).map(function (s) {
      return '<li><a class="glass round" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.label) + '">' + icon(s.icon, 22) + "</a></li>";
    }).join("");
  }

  function qrMarkup(withLogo) {
    var path = qrPath(QR_ROWS, QR_SIZE, QUIET);
    var c = TOTAL / 2;
    var logo = withLogo
      ? '<rect x="' + (c - 5.5) + '" y="' + (c - 5.5) + '" width="11" height="11" rx="1.6" fill="#fff"/><image href="' + CONFIG.logo + '" x="' + (c - 4.5) + '" y="' + (c - 4.5) + '" width="9" height="9"/>'
      : "";
    return '<svg viewBox="0 0 ' + TOTAL + " " + TOTAL + '" role="img" aria-label="QR code for ' + esc(CONFIG.cardUrl) + '" shape-rendering="crispEdges"><rect width="' + TOTAL + '" height="' + TOTAL + '" fill="#fff"/><path d="' + path + '" fill="#0b1230"/>' + logo + "</svg>";
  }

  function renderQr() {
    $("#qr").innerHTML = qrMarkup(state.logo);
    $$("[data-qr]").forEach(function (b) { b.setAttribute("aria-pressed", String((b.getAttribute("data-qr") === "logo") === state.logo)); });
  }

  function renderIcons() {
    $$("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.getAttribute("data-icon"), Number(el.getAttribute("data-size")) || 20); });
    $("#themeBtn").innerHTML = icon(state.theme === "dark" ? "sun" : "moon", 20);
    $("#themeBtn").setAttribute("aria-label", state.theme === "dark" ? t("themeToLight") : t("themeToDark"));
  }

  function applyLang() {
    document.documentElement.lang = state.lang;
    $$("[data-i]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i")); });
    $$("[data-ia]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-ia"))); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang)); });
    $("#visitLink").href = CONFIG.site + PREFIX[state.lang] + "/";
    $("#enquireLink").href = CONFIG.site + PREFIX[state.lang] + "/contact/";
    renderServices();
    renderIcons();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#0b1230" : "#eef3fb");
    renderIcons();
  }

  /* ---------- 6. Actions ---------- */
  function vcfText() {
    var adr = "Office 104\\, First Floor\\, Dolly Complex\\, Mahadev Faliya Road\\, Katargam;Surat;Gujarat;395004;India";
    return ["BEGIN:VCARD", "VERSION:3.0", "N:Chauhan;Gaurav;;;", "FN:Gaurav Chauhan", "ORG:Chauhan & Co. Solutions", "TITLE:Founder",
      "TEL;TYPE=CELL,VOICE:" + CONFIG.phone, "EMAIL;TYPE=INTERNET:" + CONFIG.email, "URL:" + CONFIG.site + "/",
      "ADR;TYPE=WORK:;;" + adr, "NOTE:WhatsApp " + CONFIG.phone + "\\nGST\\, PAN\\, MSME and accounting services in Surat", "END:VCARD"].join("\r\n") + "\r\n";
  }

  function downloadBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function copyLink() {
    var done = function () { toast(t("copied")); };
    function fallbackCopy() {
      var ta = document.createElement("textarea");
      ta.value = CONFIG.cardUrl; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { window.prompt("Copy:", CONFIG.cardUrl); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CONFIG.cardUrl).then(done, fallbackCopy);
    } else { fallbackCopy(); }
  }

  function shareCard() {
    if (navigator.share) {
      navigator.share({ title: "Chauhan & Co. Solutions", text: t("shareText"), url: CONFIG.cardUrl }).catch(function () {});
    } else { copyLink(); }
  }

  function qrCanvas(withLogo, cb) {
    var scale = 30, S = TOTAL * scale;
    var cv = document.createElement("canvas");
    cv.width = S; cv.height = S;
    var g = cv.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, S, S);
    g.fillStyle = "#0b1230";
    for (var r = 0; r < QR_SIZE; r++) {
      for (var c = 0; c < QR_SIZE; c++) {
        if ((parseInt(QR_ROWS[r].charAt(c >> 2), 16) >> (3 - (c & 3))) & 1) g.fillRect((c + QUIET) * scale, (r + QUIET) * scale, scale, scale);
      }
    }
    if (!withLogo) { cb(cv); return; }
    var img = new Image();
    img.onload = function () {
      var m = S / 2;
      g.fillStyle = "#fff"; g.fillRect(m - 5.5 * scale, m - 5.5 * scale, 11 * scale, 11 * scale);
      g.drawImage(img, m - 4.5 * scale, m - 4.5 * scale, 9 * scale, 9 * scale);
      cb(cv);
    };
    img.onerror = function () { cb(cv); };
    img.src = CONFIG.logo;
  }

  function qrBlob(cb) { qrCanvas(state.logo, function (cv) { cv.toBlob(cb, "image/png"); }); }
  function downloadQr() { qrBlob(function (b) { downloadBlob(b, "chauhan-co-solutions-qr.png"); }); }
  function shareQr() {
    qrBlob(function (b) {
      var file;
      try { file = new File([b], "chauhan-co-solutions-qr.png", { type: "image/png" }); } catch (e) { file = null; }
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: "Chauhan & Co. Solutions", text: CONFIG.cardUrl }).catch(function () {});
      } else { downloadBlob(b, "chauhan-co-solutions-qr.png"); }
    });
  }

  /* ---------- 7. Start ---------- */
  function init() {
    var savedLang = load("cardLang");
    if (savedLang && I18N[savedLang]) state.lang = savedLang;
    var savedTheme = load("cardTheme");
    state.theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme :
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

    $("#tel").href = "tel:" + CONFIG.phone;
    $("#waBtn").href = "https://wa.me/" + CONFIG.whatsapp;
    $("#fab").href = "https://wa.me/" + CONFIG.whatsapp;
    $("#mailBtn").href = "mailto:" + CONFIG.email;
    $("#addr").textContent = CONFIG.address;
    $("#dirBtn").href = CONFIG.directions;
    $("#foot-phone").textContent = CONFIG.phoneShow; $("#foot-phone").href = "tel:" + CONFIG.phone;
    $("#foot-mail").textContent = CONFIG.email; $("#foot-mail").href = "mailto:" + CONFIG.email;
    $("#foot-site").textContent = CONFIG.site.replace("https://", ""); $("#foot-site").href = CONFIG.site + "/";
    $("#year").textContent = String(new Date().getFullYear());

    renderSocial();
    renderQr();
    applyTheme();
    applyLang();

    $$(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { state.lang = b.getAttribute("data-lang"); save("cardLang", state.lang); applyLang(); });
    });
    $("#themeBtn").addEventListener("click", function () { state.theme = state.theme === "dark" ? "light" : "dark"; save("cardTheme", state.theme); applyTheme(); });
    $$("[data-qr]").forEach(function (b) { b.addEventListener("click", function () { state.logo = b.getAttribute("data-qr") === "logo"; renderQr(); }); });
    $("#saveBtn").addEventListener("click", function () { downloadBlob(new Blob([vcfText()], { type: "text/vcard" }), "gaurav-chauhan.vcf"); toast(t("saved")); });
    $("#copyBtn").addEventListener("click", copyLink);
    $("#shareBtn").addEventListener("click", shareCard);        
    $("#shareWa").href = "https://wa.me/?text=" + encodeURIComponent("Chauhan & Co. Solutions – " + CONFIG.cardUrl);
    $("#qrDl").addEventListener("click", downloadQr);
    $("#qrSh").addEventListener("click", shareQr);
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }
})();
