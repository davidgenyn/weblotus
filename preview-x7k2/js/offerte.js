(function () {
  // Webhook van de n8n-workflow "Offerte" op de Dell. Invullen in stap 3.
  var WEBHOOK_URL = "https://lotusserver.tail8f5562.ts.net/webhook/b2d6ca20-16f1-4796-b87a-2b30a2648412";

  // Prijzen komen uit de Sheet "Tarieven" via Apps Script (zie TARIEVEN.md in de repo).
  // Een prijs wijzigen = alleen in de Sheet. Deze lijst is alleen RESERVE als het ophalen mislukt.
  // n8n rekent de offerte zelf ook uit dezelfde Sheet.
  var TARIEVEN_URL = "https://script.google.com/macros/s/AKfycbz3kDEfxImBMM3_h2Dtqx-KHuIqwIf1SCkhCtKgXPiKoUAvr2WGEv9POzrPSthFvlqnKw/exec";
  var TARIEVEN = {
    basiswebsite:        { post: "Basiswebsite (tot 4 pagina's)",     betaling: "eenmalig",    prijs: 1100, vanaf: false },
    extra_pagina:        { post: "Extra pagina (per stuk)",           betaling: "eenmalig",    prijs: 120,  vanaf: false },
    seo_geo:             { post: "SEO/GEO-optimalisatie",             betaling: "eenmalig",    prijs: 800,  vanaf: false },
    automatisering:      { post: "Automatisering op maat",            betaling: "eenmalig",    prijs: 500,  vanaf: true  },
    ai_contactformulier: { post: "AI-intake op contactformulier",     betaling: "eenmalig",    prijs: 500,  vanaf: false },
    onderhoud_website:   { post: "Onderhoud website",                 betaling: "maandelijks", prijs: 30,   vanaf: false },
    onderhoud_ai:        { post: "Onderhoud AI (incl. API-verbruik)", betaling: "maandelijks", prijs: 45,   vanaf: true  }
  };
  var MAX_PAGINAS = 20;

  var form = document.getElementById("offerteformulier");
  var melding = document.getElementById("melding");
  var aantalPagina = 0;

  function euro(n) { return "€ " + n.toLocaleString("nl-BE"); }

  // Prijzen naast elke post invullen
  function vulPrijzen() {
    document.querySelectorAll("[data-prijs]").forEach(function (el) {
      var t = TARIEVEN[el.getAttribute("data-prijs")];
      var tekst = (t.vanaf ? "vanaf " : "") + euro(t.prijs);
      if (t.betaling === "maandelijks") { tekst += " <small>per maand</small>"; }
      if (el.getAttribute("data-prijs") === "extra_pagina") { tekst += " <small>per pagina</small>"; }
      el.innerHTML = tekst;
    });
  }
  vulPrijzen();

  function aiGekozen() {
    return document.getElementById("k-ai_contactformulier").checked ||
           document.getElementById("k-automatisering").checked;
  }

  // Huidige keuze als lijst van { id, aantal }
  function keuzes() {
    var lijst = [];
    ["basiswebsite", "onderhoud_website", "seo_geo", "ai_contactformulier", "automatisering"].forEach(function (id) {
      if (document.getElementById("k-" + id).checked) { lijst.push({ id: id, aantal: 1 }); }
    });
    if (aantalPagina > 0) { lijst.splice(1, 0, { id: "extra_pagina", aantal: aantalPagina }); }
    if (aiGekozen()) { lijst.push({ id: "onderhoud_ai", aantal: 1 }); }
    return lijst;
  }

  function bijwerken() {
    document.getElementById("post-onderhoud_ai").hidden = !aiGekozen();
    document.getElementById("omschrijving-blok").hidden = !document.getElementById("k-automatisering").checked;
    document.getElementById("aantal-pagina").textContent = aantalPagina;

    var lijst = keuzes();
    var ul = document.getElementById("overzicht-lijst");
    ul.innerHTML = "";
    var eenmalig = 0, maand = 0, vanafEenmalig = false, vanafMaand = false;

    lijst.forEach(function (k) {
      var t = TARIEVEN[k.id];
      var bedrag = t.prijs * k.aantal;
      if (t.betaling === "maandelijks") { maand += bedrag; vanafMaand = vanafMaand || t.vanaf; }
      else { eenmalig += bedrag; vanafEenmalig = vanafEenmalig || t.vanaf; }

      var li = document.createElement("li");
      var naam = document.createElement("span");
      naam.textContent = k.aantal > 1 ? k.aantal + " × " + t.post : t.post;
      var prijs = document.createElement("span");
      prijs.textContent = (t.vanaf ? "vanaf " : "") + euro(bedrag) + (t.betaling === "maandelijks" ? " /maand" : "");
      li.appendChild(naam); li.appendChild(prijs);
      ul.appendChild(li);
    });

    document.getElementById("overzicht-leeg").hidden = lijst.length > 0;
    document.getElementById("totaal-eenmalig").textContent = (vanafEenmalig ? "vanaf " : "") + euro(eenmalig);
    document.getElementById("totaal-maand").textContent = (vanafMaand ? "vanaf " : "") + euro(maand);
  }

  form.querySelectorAll("input[type=checkbox]").forEach(function (cb) {
    cb.addEventListener("change", bijwerken);
  });
  document.getElementById("plus-pagina").addEventListener("click", function () {
    if (aantalPagina < MAX_PAGINAS) { aantalPagina++; bijwerken(); }
  });
  document.getElementById("min-pagina").addEventListener("click", function () {
    if (aantalPagina > 0) { aantalPagina--; bijwerken(); }
  });

  function toon(tekst, soort) {
    melding.textContent = tekst;
    melding.className = "melding " + soort;
  }

  var PADEN = {
    website:       ["keuze", "website", "business", "gegevens"],
    automatisatie: ["keuze", "business", "gegevens"],
    google:        ["keuze", "business", "gegevens"]
  };
  // Welke posten bij welk pad horen; de rest wordt gewist bij het kiezen van een pad
  var POSTEN_PAD = {
    website:       ["basiswebsite", "onderhoud_website", "seo_geo", "ai_contactformulier", "automatisering"],
    automatisatie: ["ai_contactformulier", "automatisering"],
    google:        ["seo_geo"]
  };
  var TITEL_BUSINESS = {
    website: "Gevonden worden en automatiseren",
    automatisatie: "Wat wilt u automatiseren?",
    google: "Google & e-marketing"
  };
  var STAPNAAM_BUSINESS = { website: "Business", automatisatie: "Automatisatie", google: "Google & e-marketing" };
  var UITLEG_SEO = {
    website: "Uw website zo opgebouwd dat Google en AI-zoekmachines zoals ChatGPT hem vinden en begrijpen.",
    google: "Uw bestaande website zo aangepast dat Google en AI-zoekmachines zoals ChatGPT hem vinden en begrijpen."
  };
  var NAMEN = { keuze: "Keuze", website: "Website", business: "Business", gegevens: "Gegevens" };
  var UITLEG_AI = {
    website: "Elke aanvraag via uw website krijgt binnen enkele minuten een persoonlijk antwoord, en u krijgt een samenvatting.",
    automatisatie: "Elke aanvraag via het contactformulier op uw bestaande website krijgt binnen enkele minuten een persoonlijk antwoord, en u krijgt een samenvatting."
  };
  var huidig = "keuze";

  function gekozenPad() {
    var r = form.querySelector("input[name=pad]:checked");
    return r ? r.value : null;
  }
  function stappen() { return PADEN[gekozenPad() || "website"]; }

  function tekenStappenbalk() {
    var ol = document.getElementById("stappenbalk");
    var lijst = stappen(), pos = lijst.indexOf(huidig);
    ol.innerHTML = "";
    lijst.forEach(function (key, i) {
      var li = document.createElement("li");
      var naam = key === "business" ? STAPNAAM_BUSINESS[gekozenPad() || "website"] : NAMEN[key];
      li.innerHTML = '<span class="stap-nr">' + (i + 1) + "</span>" + naam;
      if (i === pos) { li.className = "actief"; li.setAttribute("aria-current", "step"); }
      else if (i < pos) { li.className = "klaar"; }
      ol.appendChild(li);
    });
  }

  function padToepassen() {
    var pad = gekozenPad() || "website";
    var toegelaten = POSTEN_PAD[pad];
    ["basiswebsite", "onderhoud_website", "seo_geo", "ai_contactformulier", "automatisering"].forEach(function (id) {
      if (toegelaten.indexOf(id) === -1) { document.getElementById("k-" + id).checked = false; }
    });
    if (pad !== "website") { aantalPagina = 0; }
    ["seo_geo", "ai_contactformulier", "automatisering"].forEach(function (id) {
      document.getElementById("post-" + id).hidden = toegelaten.indexOf(id) === -1;
    });
    document.getElementById("business-titel").textContent = TITEL_BUSINESS[pad];
    document.getElementById("uitleg-ai_contactformulier").textContent = UITLEG_AI[pad === "automatisatie" ? "automatisatie" : "website"];
    document.getElementById("uitleg-seo_geo").textContent = UITLEG_SEO[pad === "google" ? "google" : "website"];
    bijwerken();
    tekenStappenbalk();
  }

  function gaNaar(key) {
    toon("", "");
    huidig = key;
    form.querySelectorAll("fieldset").forEach(function (fs) {
      fs.hidden = fs.getAttribute("data-stap") !== key;
    });
    tekenStappenbalk();
    form.querySelector("fieldset[data-stap='" + key + "'] legend").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function stap(richting) {
    var lijst = stappen(), pos = lijst.indexOf(huidig);
    if (richting === "vorige") { if (pos > 0) { gaNaar(lijst[pos - 1]); } return; }
    if (huidig === "keuze" && !gekozenPad()) {
      toon("Kies eerst wat u zoekt.", "fout");
      return;
    }
    var volgende = lijst[pos + 1];
    if (volgende === "gegevens" && keuzes().length === 0) {
      toon("Kies minstens één onderdeel voordat u verdergaat.", "fout");
      return;
    }
    gaNaar(volgende);
  }

  form.querySelectorAll("[data-richting]").forEach(function (b) {
    b.addEventListener("click", function () { stap(b.getAttribute("data-richting")); });
  });
  form.querySelectorAll("input[name=pad]").forEach(function (r) {
    r.addEventListener("change", function () { toon("", ""); padToepassen(); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.website.value) { return; } // honingpot gevuld: bot, stil negeren

    var naam = form.naam, email = form.email;
    if (!naam.checkValidity() || !email.checkValidity()) {
      toon("Vul uw naam en een geldig e-mailadres in.", "fout");
      (naam.checkValidity() ? email : naam).reportValidity();
      return;
    }
    if (WEBHOOK_URL.indexOf("http") !== 0) {
      toon("Het formulier is nog niet gekoppeld. Mail ons op info@weblotus.be.", "fout");
      return;
    }
    var tsVeld = form.querySelector("[name='cf-turnstile-response']");
    var token = tsVeld ? tsVeld.value : "";
    if (!token) {
      toon("Even geduld, de beveiligingscontrole is nog bezig. Probeer het over enkele seconden opnieuw.", "fout");
      return;
    }

    var gegevens = {
      pad: gekozenPad(),
      naam: naam.value.trim(),
      email: email.value.trim(),
      bedrijf: form.bedrijf.value.trim(),
      telefoon: form.telefoon.value.trim(),
      opmerking: form.opmerking.value.trim(),
      omschrijving_automatisering: document.getElementById("k-automatisering").checked ? form.omschrijving.value.trim() : "",
      keuzes: keuzes(),
      turnstile: token
    };

    var knop = document.getElementById("verstuur");
    knop.disabled = true;
    toon("Even geduld, uw aanvraag wordt verstuurd…", "ok");

    fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(gegevens)
    })
    .then(function (r) {
      if (!r.ok) { throw new Error("status " + r.status); }
      toon("", "");
      knop.hidden = true;
      toonBevestiging();
    })
    .catch(function () {
      toon("Verzenden is niet gelukt. Mail ons rechtstreeks op info@weblotus.be.", "fout");
      if (window.turnstile) { window.turnstile.reset(); }
    })
    .finally(function () { knop.disabled = false; });
  });

  // Bevestigingsvenster: 7 seconden aftellen, daarna naar de startpagina (zelfde tabblad)
  function toonBevestiging() {
    var venster = document.getElementById("bevestiging");
    var sec = document.getElementById("bev-sec");
    var over = 7;
    venster.hidden = false;
    document.getElementById("bev-knop").focus();
    var klok = setInterval(function () {
      over--;
      sec.textContent = over;
      if (over <= 0) {
        clearInterval(klok);
        location.replace("index.html");
      }
    }, 1000);
  }

  padToepassen();

  // Actuele prijzen ophalen uit de Sheet "Tarieven" (Apps Script).
  // De pagina toont eerst de reserveprijzen en vervangt ze zodra het antwoord binnenkomt,
  // ook als Google er even over doet. Alleen prijs en vanaf worden overgenomen.
  // Lukt het helemaal niet, dan blijft de reserve staan.
  if (TARIEVEN_URL.indexOf("https://") === 0) {
    fetch(TARIEVEN_URL)
      .then(function (r) { if (!r.ok) { throw new Error("HTTP " + r.status); } return r.json(); })
      .then(function (data) {
        var rijen = data && data.tarieven;
        if (!Array.isArray(rijen)) { throw new Error("onverwacht antwoord"); }
        rijen.forEach(function (rij) {
          var t = TARIEVEN[rij.id];
          var p = Number(rij.prijs);
          if (t && isFinite(p) && p >= 0) {
            t.prijs = p;
            t.vanaf = rij.vanaf === true;
          }
        });
        vulPrijzen();
        bijwerken();
      })
      .catch(function (e) { console.warn("Tarieven niet geladen, reserveprijzen gebruikt:", e); });
  }
})();
