(function () {
  var cfg = window.GORKHA || {};

  /* ---------- Mobile nav ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- WhatsApp ---------- */
  var waNumber = (cfg.whatsappNumber || "").replace(/[^0-9]/g, "");
  function waLink(text) {
    return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(text);
  }
  var defaultMsg =
    "Hello GORKHA'S FOOD, I am interested in Organic Moringa Powder by Gorkha. " +
    "Pack size: [100 g / 200 g]. Quantity: [ ]. Delivery country: [ ]. City / postal code: [ ]. " +
    "Please share the current price, availability and delivery details.";
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    if (!waNumber) { el.hidden = true; return; }
    el.hidden = false;
    el.setAttribute("href", waLink(defaultMsg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  /* ---------- Enquiry form ---------- */
  var form = document.getElementById("enquiry-form");
  if (!form) return;

  var orderBox = document.getElementById("order-fields");
  var status = document.getElementById("form-status");
  var waBtn = document.getElementById("wa-from-form");
  var startedAt = Date.now();

  function val(name) {
    var el = form.elements[name];
    return el ? (el.value || "").trim() : "";
  }
  function isOrder() { return val("enquiryType") === "Order enquiry"; }

  function syncOrderFields() {
    var order = isOrder();
    orderBox.hidden = !order;
    orderBox.querySelectorAll("[data-order-required]").forEach(function (el) {
      el.required = order;
      if (!order) { var w = el.closest(".field"); if (w) w.classList.remove("invalid"); }
    });
  }
  form.elements["enquiryType"].addEventListener("change", syncOrderFields);

  // Prefill from links such as contact.html?type=order&pack=100%20g or ?intl=1
  var qs = new URLSearchParams(location.search);
  if (qs.get("type") === "order" || qs.get("intl")) form.elements["enquiryType"].value = "Order enquiry";
  if (qs.get("pack")) form.elements["packSize"].value = qs.get("pack");
  if (qs.get("intl") && form.elements["message"] && !form.elements["message"].value) {
    form.elements["message"].value = "I would like to check delivery availability to my country.";
  }
  syncOrderFields();

  function setError(field, msg) {
    var wrap = field.closest(".field");
    if (!wrap) return;
    var err = wrap.querySelector(".error");
    if (msg) {
      wrap.classList.add("invalid");
      field.setAttribute("aria-invalid", "true");
      if (err) err.textContent = msg;
    } else {
      wrap.classList.remove("invalid");
      field.removeAttribute("aria-invalid");
    }
  }

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var phoneRe = /^\+?[0-9][0-9\s()\-]{6,18}[0-9]$/;

  function validate() {
    var firstBad = null;
    var fields = form.querySelectorAll("input, select, textarea");
    fields.forEach(function (f) {
      if (f.type === "hidden" || f.name === "_honey") return;
      var msg = "";
      var v = (f.value || "").trim();
      if (f.required && f.type === "checkbox" && !f.checked) msg = "Please tick this box to continue.";
      else if (f.required && f.type !== "checkbox" && !v) msg = "This field is required.";
      else if (v && f.name === "email" && !emailRe.test(v)) msg = "Please enter a valid email address.";
      else if (v && (f.name === "mobile" || f.name === "whatsapp") && !phoneRe.test(v)) msg = "Please enter a valid number, including country code (e.g. +91 98765 43210).";
      else if (v && f.name === "quantity" && (!/^\d+$/.test(v) || parseInt(v, 10) < 1)) msg = "Please enter a whole number of packs (1 or more).";
      setError(f, msg);
      if (msg && !firstBad) firstBad = f;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function reference() {
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, "0"); };
    var rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    return "GF-" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + rand;
  }

  function summaryText(ref) {
    var lines = ["Hello GORKHA'S FOOD, I am interested in Organic Moringa Powder by Gorkha."];
    if (isOrder()) {
      lines.push("Pack size: " + (val("packSize") || "-") + ". Quantity: " + (val("quantity") || "-") + ".");
      lines.push("Delivery country: " + (val("country") || "-") + ". City / postal code: " + (val("city") || "-") + " / " + (val("postal") || "-") + ".");
      lines.push("Please share the current price, availability and delivery details.");
    } else if (val("message")) {
      lines.push(val("message"));
    }
    if (ref) lines.push("(Enquiry ref: " + ref + ")");
    return lines.join(" ");
  }

  function show(kind, html) {
    status.className = "form-status show " + kind;
    status.innerHTML = html;
    status.setAttribute("tabindex", "-1");
    status.focus();
  }

  function mailtoFallback(ref) {
    var body = [
      "Enquiry ref: " + ref,
      "Type: " + val("enquiryType"),
      "Name: " + val("name"),
      "Email: " + val("email"),
      "Mobile: " + val("mobile"),
      "WhatsApp: " + val("whatsapp"),
      "Preferred contact: " + val("contactMethod"),
      "Best time: " + val("bestTime"),
      "Pack size: " + val("packSize"),
      "Quantity: " + val("quantity"),
      "Country: " + val("country"),
      "Address: " + val("address"),
      "City: " + val("city"),
      "State / Province: " + val("state"),
      "Postal code: " + val("postal"),
      "Message: " + val("message")
    ].join("\n");
    return "mailto:" + cfg.email + "?subject=" + encodeURIComponent("Enquiry " + ref + " - Organic Moringa Powder") + "&body=" + encodeURIComponent(body);
  }

  if (waBtn) {
    if (!waNumber) waBtn.hidden = true;
    waBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.open(waLink(summaryText("")), "_blank", "noopener");
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.className = "form-status";
    if (!validate()) return;
    // Spam protection: honeypot + minimum fill time
    if (form.elements["_honey"].value || Date.now() - startedAt < 3000) {
      show("ok", "<strong>Thank you!</strong>Your enquiry has been received.");
      return;
    }
    var ref = reference();
    var submit = form.querySelector("button[type=submit]");
    submit.disabled = true;
    var oldLabel = submit.textContent;
    submit.textContent = "Sending…";

    var payload = {
      _subject: "New enquiry " + ref + " - " + val("enquiryType"),
      _template: "table",
      _captcha: "false",
      "Reference": ref,
      "Enquiry type": val("enquiryType"),
      "Full name": val("name"),
      "Email": val("email"),
      "Mobile": val("mobile"),
      "WhatsApp": val("whatsapp"),
      "Preferred contact method": val("contactMethod"),
      "Best time to contact": val("bestTime"),
      "Product": val("product"),
      "Pack size": val("packSize"),
      "Quantity": val("quantity"),
      "Country": val("country"),
      "Address": val("address"),
      "City": val("city"),
      "State / Province": val("state"),
      "Postal code": val("postal"),
      "Message": val("message"),
      "Consent": "Agreed to be contacted and to the Privacy Policy",
      _replyto: val("email")
    };

    var done = false;
    if (cfg.formEndpoint) {
      fetch(cfg.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.success !== "false" && j.success !== false, j: j }; }); })
        .then(function (res) {
          if (!res.ok) throw new Error("bad response");
          done = true;
          show("ok", "<strong>Thank you!</strong>Your enquiry has been received (reference <b>" + ref + "</b>). The GORKHA'S FOOD team will contact you using your preferred contact method to discuss product availability, pricing and delivery details.");
          form.reset();
          syncOrderFields();
        })
        .catch(function () {
          show("err", "<strong>We couldn't send your enquiry automatically.</strong>Please <a href=\"" + mailtoFallback(ref) + "\">click here to send it by email</a>" + (waNumber ? " or use the WhatsApp button below" : "") + ". Your details have been kept in the form.");
        })
        .finally(function () { submit.disabled = false; submit.textContent = oldLabel; });
    } else {
      submit.disabled = false; submit.textContent = oldLabel;
      show("err", "<strong>Online sending isn't set up yet.</strong>Please <a href=\"" + mailtoFallback(ref) + "\">send your enquiry by email</a>.");
    }
  });

  form.addEventListener("input", function (e) {
    if (e.target.closest(".field.invalid")) setError(e.target, "");
  });
})();
