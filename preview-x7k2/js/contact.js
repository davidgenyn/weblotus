(function () {
    var WEBHOOK_URL = "https://lotusserver.tail8f5562.ts.net/webhook/88812cc3-22ab-4f94-89fa-996efddad2ba";
  
  var form = document.getElementById("contactformulier");
  var melding = document.getElementById("formulier-melding");
  var knop = form.querySelector("button[type=submit]");

  function toon(tekst, soort) {
    melding.textContent = tekst;
    melding.className = "formulier-melding " + soort;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (form.website.value) { return; } // honingpot gevuld: bot, stil negeren

    if (!form.checkValidity()) {
      toon("Vul de velden met een sterretje in en controleer uw e-mailadres.", "fout");
      form.reportValidity();
      return;
    }

    var tsVeld = form.querySelector("[name='cf-turnstile-response']");
    var token = tsVeld ? tsVeld.value : "";
    if (!token) {
      toon("Even geduld, de beveiligingscontrole is nog bezig. Probeer het over enkele seconden opnieuw.", "fout");
      return;
    }

    var gegevens = {
      naam: form.naam.value.trim(),
      email: form.email.value.trim(),
      bedrijf: form.bedrijf.value.trim(),
      telefoon: form.telefoon.value.trim(),
      type: form.type.value,
      bericht: form.bericht.value.trim(),
      turnstile: token
    };

    knop.disabled = true;
    toon("Even geduld, uw aanvraag wordt verstuurd…", "ok");

    fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(gegevens)
    })
    .then(function (r) {
      if (!r.ok) { throw new Error("status " + r.status); }
      form.reset();
      if (window.turnstile) { window.turnstile.reset(); }
      toon("", "");
      toonBevestiging();
    })
    .catch(function () {
      toon("Verzenden is niet gelukt. Mail ons rechtstreeks op info@weblotus.be.", "fout");
      if (window.turnstile) { window.turnstile.reset(); }
    })
    .finally(function () { knop.disabled = false; });
  });

  // Bevestigingsvenster: 7 seconden aftellen, daarna sluiten (we staan al op de startpagina)
  function toonBevestiging() {
    var venster = document.getElementById("bevestiging");
    var sec = document.getElementById("bev-sec");
    var sluitKnop = document.getElementById("bev-knop");
    var over = 7;
    var klok;
    venster.hidden = false;
    sluitKnop.focus();
    function sluit() {
      clearInterval(klok);
      venster.hidden = true;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    klok = setInterval(function () {
      over--;
      sec.textContent = over;
      if (over <= 0) { sluit(); }
    }, 1000);
    sluitKnop.onclick = sluit;
  }
})();
