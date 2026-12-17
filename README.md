# Weblotus — website weblotus.be

Bedrijfssite van **Weblotus** (David Genyn): zichtbare websites, AI-automatisering, Google & e-marketing en onderhoud voor zelfstandigen en KMO's.

> **Status:** de site is nog niet gelanceerd. De echte site staat op het voorlopige pad **https://weblotus.be/preview-x7k2/** (met `noindex`, niet vindbaar in Google). Het hoofddomein toont de standaardpagina van Vimexx.
>
> **Hosting:** sinds 16-12-2026 draait de site op **Vimexx** (vroeger GitHub Pages). Deze repo is de bron: een wijziging hier wordt automatisch naar Vimexx gestuurd. Zie punt 4, punt 10 en het logboek in punt 13.

---

## Inhoud

1. [Overzicht: wat staat waar](#1-overzicht-wat-staat-waar)
2. [Domeinnaam en DNS (Vimexx)](#2-domeinnaam-en-dns-vimexx)
3. [E-mail info@weblotus.be](#3-e-mail-infoweblotusbe)
4. [Hosting: Vimexx, SSL-certificaat en beveiligingsheaders](#4-hosting-vimexx-ssl-certificaat-en-beveiligingsheaders)
5. [Bestanden in deze repo](#5-bestanden-in-deze-repo)
6. [De pagina's](#6-de-paginas)
7. [Contactformulier (project 6a)](#7-contactformulier-project-6a)
8. [Prijsindicatie (project 6b)](#8-prijsindicatie-project-6b)
9. [Prijzen: Google Sheet → website](#9-prijzen-google-sheet--website)
10. [De site aanpassen en uploaden](#10-de-site-aanpassen-en-uploaden)
11. [Externe diensten en accounts](#11-externe-diensten-en-accounts)
12. [Open punten](#12-open-punten)
13. [Logboek: verhuis naar Vimexx (december 2026)](#13-logboek-verhuis-naar-vimexx-december-2026)

---

## 1. Overzicht: wat staat waar

| Onderdeel | Waar | Beheer |
|---|---|---|
| Domeinnaam **weblotus.be** | Vimexx | DirectAdmin (Vimexx) |
| DNS-records | Vimexx, DirectAdmin | Records wijzen naar de Vimexx-server |
| E-mail **info@weblotus.be** | Vimexx (Webhosting België Basic) | DirectAdmin + webmail |
| Website (online) | Vimexx (Webhosting België Basic), map `public_html` van weblotus.be | Automatische upload vanuit deze repo |
| Website (bron) | Deze repo: **github.com/davidgenyn/weblotus** | GitHub; de workflow "Website naar Vimexx" stuurt wijzigingen door |
| Prijzen | Google Sheet **"Tarieven"** (lotusflow.contact@gmail.com) | Google Sheets + Apps Script |
| Formulieren (contact + prijsindicatie) | n8n op de Dell (**lotusserver**), bereikbaar via Tailscale Funnel | n8n |

```
Deze repo (GitHub) ──► workflow "Website naar Vimexx" (FTPS) ──► Vimexx
                                                                   │
Bezoeker ──► weblotus.be (DNS bij Vimexx) ──► Vimexx-server (Apache, public_html)
                                                 │
                    prijzen ◄── Apps Script ◄── Google Sheet "Tarieven"
                                                 │
        formulieren ──► Tailscale Funnel ──► n8n op de Dell ──► mail / Sheet / Telegram
```

---

## 2. Domeinnaam en DNS (Vimexx)

| Gegeven | Waarde |
|---|---|
| Domein | **weblotus.be** |
| Registrar | Vimexx |
| Looptijd | actief tot 13-09-2027, automatische verlenging aan |
| Pakket | Webhosting België Basic |
| DNS-beheer | **DirectAdmin** bij Vimexx |

**DNS-records voor de website** (in DirectAdmin):

| Type | Naam | Wijst naar |
|---|---|---|
| A | weblotus.be | `185.220.172.65` (de Vimexx-server `web0172.zxcs.be`) |
| CNAME | www | weblotus.be |

Er staat geen AAAA-record (IPv6) voor de website zelf. Dat is bewust: het is niet nagekeken of de webserver de site over IPv6 aanbiedt.

**Vroeger (tot 16-12-2026, GitHub Pages):** vier A-records naar `185.199.108.153`, `185.199.109.153`, `185.199.110.153` en `185.199.111.153`, en `www` als CNAME naar `davidgenyn.github.io`. Die zijn verwijderd.

Een wijziging aan deze records komt in ongeveer tien minuten door (TTL 600 seconden).

**Mailrecords** (MX, SPF, DKIM, DMARC) blijven bij Vimexx. Die zijn automatisch door Vimexx gezet. **Niet aanpassen** bij werk aan de website, anders breekt de e-mail.

Het oude domein **lotusflow.net** is opgezegd en loopt af op 05-09-2027.

---

## 3. E-mail info@weblotus.be

| Gegeven | Waarde |
|---|---|
| Mailbox | info@weblotus.be |
| Beheer | DirectAdmin (server web0172.zxcs.be) |
| Uitgaand (SMTP) | mail.zxcs.nl, poort **465**, SSL/TLS |
| Inkomend (IMAP) | mail.zxcs.nl, poort **993**, SSL/TLS |
| Login | het volledige e-mailadres (wachtwoord staat **niet** in deze repo) |
| Verzendlimiet | 200 mails per dag |

De n8n-workflows mailen vanaf info@weblotus.be met de credential **"SMTP info@weblotus.be"**.
Wijzig je het wachtwoord van de mailbox, pas het dan ook aan in de SMTP- en IMAP-credentials in n8n, anders stoppen de mails.

---

## 4. Hosting: Vimexx, SSL-certificaat en beveiligingsheaders

### Waar staat de site?

Sinds 16-12-2026 staat de site op het hostingpakket bij **Vimexx**. Vroeger stond ze op GitHub Pages. De reden van de verhuis: GitHub Pages kan geen beveiligingsheaders meesturen, waardoor de site een **D** scoorde op securityheaders.com. Op Vimexx stuurt de server ze wel mee.

| Gegeven | Waarde |
|---|---|
| Pakket | Webhosting België Basic (8 GB), betaald tot 13-09-2027 |
| Server | `web0172.zxcs.be` (`185.220.172.65`), webserver Apache |
| Beheer | DirectAdmin, te openen via het Vimexx-klantenpaneel → Mijn Hostings → **Direct inloggen** |
| Map van de site | `domains/weblotus.be/public_html/` |
| Soort site | Statische site: alleen HTML, CSS en JavaScript, geen database of PHP |
| Live (preview) | https://weblotus.be/preview-x7k2/ |
| Hoofddomein | De standaardpagina van Vimexx (`index.html` in `public_html`, staat niet in deze repo) |
| Extra kosten | geen |

De bestanden komen op Vimexx via de automatische upload uit deze repo, zie punt 10. Rechtstreeks in `public_html` iets wijzigen heeft geen zin: bij de volgende upload geldt opnieuw wat in de repo staat.

### SSL-certificaat (https)

| Gegeven | Waarde |
|---|---|
| Wie levert het certificaat? | **Let's Encrypt**, gratis, aangevraagd via DirectAdmin |
| Waar in DirectAdmin? | SSL Certificates → "Free & automatic certificate from Let's Encrypt" → de plugin-pagina **Let's Encrypt certificaten** |
| Vernieuwd op | 16-12-2026, geldig tot 16-03-2027 |
| Vernieuwen | **AutoRenew staat op Ja**: Vimexx vernieuwt het certificaat zelf |
| Voorwaarde | Het A-record van weblotus.be moet naar de Vimexx-server blijven wijzen (zie punt 2). Wijst het ergens anders heen, dan kan het certificaat niet vernieuwen. Zo is het vorige certificaat op 12-12-2026 verlopen, toen het domein naar GitHub wees. |
| http → https | **Force SSL** staat aan in DirectAdmin (domeinpagina → Options → Force SSL) |
| Controle | Hangslotje in de adresbalk bij https://weblotus.be/preview-x7k2/ |

De **e-mail** (mail.zxcs.nl, poorten 465 en 993) gebruikt het certificaat van Vimexx. Daar hoef je niets voor te doen.

**Probleem met https?** Open in DirectAdmin de pagina **Let's Encrypt certificaten**. Staat er bij Status iets anders dan een vervaldatum, kijk dan eerst de DNS-records na (punt 2) en klik daarna op **Vernieuw**.

### Beveiligingsheaders

Een header is een regel die de server meestuurt met elke pagina. Ze vertelt de browser van de bezoeker wat hij met de site wel en niet mag doen. De headers staan in het bestand **`.htaccess`** in de hoofdmap van deze repo; elke regel heeft daar een regel uitleg.

| Header | Wat ze doet |
|---|---|
| Strict-Transport-Security | De browser opent de site een jaar lang alleen nog via https |
| Content-Security-Policy | Lijst van toegelaten bronnen; al de rest weigert de browser (zie hieronder) |
| X-Frame-Options | De site mag niet in een kader van een andere site geladen worden (clickjacking) |
| X-Content-Type-Options | De browser mag niet raden naar het bestandstype |
| Referrer-Policy | Bij een klik naar een andere site wordt alleen het domein doorgegeven |
| Permissions-Policy | Camera, microfoon en locatie staan uit; de site gebruikt ze niet |

**Score:** **A+** op securityheaders.com (scan van 16-12-2026, https://weblotus.be/preview-x7k2/). Vóór de verhuis was dat **D**.

**Wat de Content-Security-Policy toelaat**

| Bron | Waarvoor |
|---|---|
| De eigen site | Pagina's, scripts in `js/`, afbeeldingen, opmaak |
| `challenges.cloudflare.com` | Cloudflare Turnstile (spamcontrole op de formulieren) |
| `lotusserver.tail8f5562.ts.net` | De formulieren versturen naar n8n op de Dell |
| `script.google.com` en `script.googleusercontent.com` | De prijzen ophalen op de offertepagina |

**Let op bij wijzigingen:**

- **Scripts horen in aparte bestanden** in `preview-x7k2/js/`. Een script dat rechtstreeks in een HTML-pagina staat (`<script>` zonder `src`) wordt door de browser geweigerd. Daarom zijn `contact.js`, `workflow-animatie.js` en `offerte.js` op 16-12-2026 uit de pagina's gehaald.
- **Nieuw n8n-adres of een nieuwe externe dienst?** Voeg ze toe aan de regel `Content-Security-Policy` in `.htaccess`, anders werkt dat onderdeel niet meer. De browser toont de weigering in de console (F12).
- **Het hulpbestand van de upload** (`.ftp-deploy-sync-state.json`, zie punt 10) is in `.htaccess` afgeschermd voor bezoekers.

**Let op:** deze repo is **publiek**. Zet hier dus nooit wachtwoorden, API-keys of geheime sleutels.

---

## 5. Bestanden in deze repo

**Map `preview-x7k2/`: de echte site**

| Bestand | Wat |
|---|---|
| `index.html` | Startpagina (navigatie, hero met animatie, diensten, werkwijze, over, contactformulier, footer) |
| `websites.html` | Dienstpagina **Zichtbare websites** |
| `automatisering.html` | Dienstpagina **AI-automatisering** |
| `google.html` | Dienstpagina **Google & e-marketing** |
| `onderhoud.html` | Dienstpagina **Onderhoud & ondersteuning** |
| `offerte.html` | Prijssimulator **Bereken uw prijsindicatie** |
| `logo-mail.png` | Logo voor de HTML-mails van n8n |
| `js/contact.js` | Script van het contactformulier (hoort bij `index.html`) |
| `js/workflow-animatie.js` | De workflow-animatie in de hero (hoort bij `index.html`) |
| `js/offerte.js` | Script van de prijssimulator (hoort bij `offerte.html`) |

Het logo en de iconen zitten als afbeelding **in** de HTML-bestanden (base64). Je hebt dus geen aparte afbeeldingsbestanden nodig om de pagina's te tonen.

**Hoofdmap**

| Bestand | Wat |
|---|---|
| `README.md` | Deze uitleg |
| `.htaccess` | De beveiligingsheaders voor de Vimexx-server (zie punt 4). Gaat mee naar Vimexx. |
| `.github/workflows/naar-vimexx.yml` | De workflow die de site naar Vimexx stuurt (zie punt 10). Gaat niet mee naar Vimexx. |
| `TARIEVEN.md` | Uitgebreide uitleg over de koppeling Sheet → prijzen, met installatie en foutzoeken |
| `tarieven.gs` | Kopie van het Apps Script (het echte script staat in de Google Sheet) |
| `schema-prijsindicatie.png` | Schema van de prijsindicatie, van invullen tot mail |

Alleen de map `preview-x7k2/` en `.htaccess` gaan naar Vimexx. `README.md`, `TARIEVEN.md` en `tarieven.gs` blijven alleen in de repo.

Het bestand `CNAME` is op 16-12-2026 verwijderd: het diende alleen voor GitHub Pages.

---

## 6. De pagina's

| Pagina | Inhoud |
|---|---|
| **Navigatiebalk** (alle pagina's) | Logo + "weblotus" (link naar start), en de links **Diensten · Werkwijze · Over · Contact** |
| **Hero** (index) | Titel "Zichtbare website en AI automatisering voor zelfstandigen en KMO's", knoppen *Neem contact op* en *Bereken uw prijsindicatie*, en rechts een workflow-animatie (trigger → API → AI Agent → e-mail). De animatie is alleen zichtbaar op schermen vanaf 1280 px breed. |
| **Diensten** (index) | Vier blokken. De titel van elk blok is een knop naar de eigen dienstpagina. Achter de blokken staat een licht lotus-watermerk. |
| **Dienstpagina's** | Zelfde achtergrond en watermerk als het dienstenvak, uitleg per dienst, knoppen naar contact en prijsindicatie |
| **Werkwijze, Over** (index) | Stappen van samenwerken en voorstelling |
| **Contact** (index) | Contactformulier, zie punt 7 |
| **offerte.html** | Prijssimulator, zie punt 8 |

Klantwebsites bouwt Weblotus in **WordPress**, zodat de klant zijn site zelf kan bijwerken via het CMS. De klant krijgt daarvoor een handleiding.

---

## 7. Contactformulier (project 6a)

| Stap | Wat er gebeurt |
|---|---|
| 1 | De bezoeker vult het formulier in op `index.html` (naam, e-mail, bedrijf, telefoon, type, bericht), met **Cloudflare Turnstile** tegen spam |
| 2 | Het formulier stuurt de gegevens naar n8n via **Tailscale Funnel** (`lotusserver.tail8f5562.ts.net/webhook/…`) |
| 3 | n8n controleert: Turnstile, MX/NS van het e-maildomein, wegwerpadressen, maximum aantal aanvragen per dag |
| 4 | Een AI-agent (Claude) maakt een samenvatting en een antwoord in de u-vorm |
| 5 | Zonder waarschuwing: mail naar de klant (HTML met logo). Met waarschuwing: mail naar info@weblotus.be. |
| 6 | Een rij in de Google Sheet **"Intake AI"**, plus een Telegram-melding |
| 7 | De bezoeker ziet een bevestigingsvenster |

De workflow, met uitleg, staat in de portfolio op GitHub (project 6a).

---

## 8. Prijsindicatie (project 6b)

Zie het schema **`schema-prijsindicatie.png`**.

| Stap | Wat er gebeurt |
|---|---|
| 1 | De bezoeker opent `offerte.html`. De pagina haalt de actuele prijzen op uit de Sheet (zie punt 9). |
| 2 | Keuze: **Website**, **Automatisatie (zonder website)** of **Google & e-marketing (zonder website)** |
| 3 | De bezoeker vinkt posten aan. De prijsindicatie rekent live in de browser. |
| 4 | Gegevens invullen + Turnstile → versturen naar n8n (Tailscale Funnel) |
| 5 | n8n: beveiliging, prijzen opnieuw berekenen met dezelfde Sheet, AI schrijft de tekst (nooit bedragen), offerte samenstellen |
| 6 | Een rij in het tabblad **"Offertes"** van de Sheet Tarieven |
| 7 | Zonder waarschuwing: mail met de prijsindicatie naar de klant (BCC info@weblotus.be). Met waarschuwing: mail naar info@weblotus.be. |
| 8 | Telegram-melding |

Overal staat **"vrijblijvende prijsindicatie, geen bindende offerte"**.

---

## 9. Prijzen: Google Sheet → website

**Een prijs wijzigen = alleen in de Google Sheet "Tarieven".** Daarna nemen zowel de site als de offertemail de nieuwe prijs over. Op GitHub hoef je niets aan te passen.

| Onderdeel | Uitleg |
|---|---|
| Sheet | "Tarieven", tabblad `Tarieven`, kolommen `id · dienst · post · betaling · prijs · vanaf` |
| Apps Script | "Tarieven Weblotus", in de Sheet (Extensions → Apps Script). Leest alleen id, prijs en vanaf, en schrijft niets. |
| Website | `offerte.html` vraagt bij elk bezoek de prijzen op via de URL van het script (`TARIEVEN_URL`) |
| Reserve | Lukt dat niet, dan toont de pagina de reserveprijzen uit `offerte.html` |
| Veiligheid | De Sheet zelf blijft **privé** ("Private to only me"). Alleen de prijzen zijn via het script leesbaar. De klant heeft geen Google-account nodig. |
| Zonder Dell | Dit deel draait volledig bij Google |

Alle details (installatie, script aanpassen zonder dat de URL verandert, nieuwe post toevoegen, foutzoeken) staan in **[TARIEVEN.md](TARIEVEN.md)**.

---

## 10. De site aanpassen en uploaden

### Hoe een wijziging online komt

Je werkt zoals vroeger in deze repo. Het verschil zit in de laatste stap: vroeger zette GitHub Pages de bestanden online, nu stuurt de workflow **"Website naar Vimexx"** ze naar de Vimexx-server.

| Stap | Wat je doet |
|---|---|
| 1 | Vertrek **altijd** van de laatste versie van een bestand uit deze repo, niet van een oude kopie. Een oude index zonder contactformulier heeft het formulier al eens laten verdwijnen. |
| 2 | Pas het bestand aan en controleer het lokaal in je browser |
| 3 | Op GitHub: ga naar de juiste map → **Add file → Upload files** → sleep het bestand erin → korte omschrijving → **Commit changes** |
| 4 | De workflow start vanzelf en stuurt de gewijzigde bestanden naar Vimexx. De upload van 16-12-2026 was binnen de minuut klaar. |
| 5 | Ververs de site met **Ctrl + F5** |

Alle pagina's moeten in **dezelfde map** (`preview-x7k2/`) staan, anders werken de links tussen de pagina's niet. Scripts horen in `preview-x7k2/js/` (zie punt 4).

### De workflow "Website naar Vimexx"

| Gegeven | Waarde |
|---|---|
| Bestand | `.github/workflows/naar-vimexx.yml` |
| Start vanzelf | Bij elke wijziging op `main` in de map `preview-x7k2/` of aan `.htaccess` |
| Start met de hand | Tabblad **Actions** → **Website naar Vimexx** → **Run workflow** |
| Verbinding | FTPS (versleuteld) naar `web0172.zxcs.be`, met het FTP-account `github@weblotus.be` |
| Doelmap | `public_html/` van weblotus.be |
| Wat gaat mee | De map `preview-x7k2/` en `.htaccess` |
| Wat gaat niet mee | `README.md`, `TARIEVEN.md`, `tarieven.gs`, `CNAME` en alles van git |
| Hulpbestand | De workflow bewaart op de server `.ftp-deploy-sync-state.json`: de lijst van wat al verstuurd is, zodat alleen gewijzigde bestanden opnieuw gaan. Er staat niets geheims in en het is afgeschermd voor bezoekers. |

De aanmeldgegevens staan als **secrets** in de repo (Settings → Secrets and variables → Actions). Een secret kan niemand achteraf uitlezen, ook de eigenaar niet.

| Secret | Inhoud |
|---|---|
| `FTP_SERVER` | de naam van de Vimexx-server |
| `FTP_USERNAME` | het FTP-account voor GitHub |
| `FTP_PASSWORD` | het wachtwoord van dat account (staat **nergens** in deze repo) |

### Nakijken of een upload gelukt is

Ga naar het tabblad **Actions**. Elke upload is een regel: een groen vinkje is gelukt, een rood kruis is mislukt. Bij een mislukte upload stuurt GitHub een mail. Klik op de run om de foutmelding te lezen.

| Foutmelding | Betekenis |
|---|---|
| `Input required and not supplied: server` | Een secret ontbreekt (dit was run 1 op 16-12-2026, vóór de secrets bestonden) |
| Aanmelden mislukt | Het wachtwoord in `FTP_PASSWORD` klopt niet meer met het FTP-account in DirectAdmin |

**Wachtwoord van het FTP-account wijzigen:** in DirectAdmin onder FTP Management (`github@weblotus.be` → change), en daarna dezelfde waarde in de secret `FTP_PASSWORD` zetten.

---

## 11. Externe diensten en accounts

| Dienst | Waarvoor | Account |
|---|---|---|
| Vimexx | Domein, DNS, e-mail en hosting van de website | Vimexx-klantaccount / DirectAdmin; tweestapsverificatie op het klantenpaneel aan sinds 16-12-2026 |
| Vimexx FTP | Upload van de site door GitHub | `github@weblotus.be`, apart account dat alleen in de map van weblotus.be kan (wachtwoord alleen in de secret `FTP_PASSWORD`) |
| GitHub | Code (bron van de site) en de upload-workflow | davidgenyn; tweestapsverificatie aan sinds 16-12-2026 |
| Google Sheets + Apps Script | Prijzen, Offertes, Intake AI | lotusflow.contact@gmail.com |
| Cloudflare Turnstile | Spamcontrole op de formulieren | Cloudflare-account (de geheime sleutel staat alleen in n8n, **nooit** hier; geheime sleutel laatst vernieuwd op 15-12-2026); tweestapsverificatie aan sinds 16-12-2026 |
| Tailscale Funnel | Publieke toegang tot de webhooks van n8n op de Dell | Tailscale (GitHub-login), machine `lotusserver` |
| n8n | Workflows 6a en 6b | Op de Dell, Docker. Beheerscherm binnen het eigen netwerk op poort 5678; van buitenaf niet bereikbaar (getest op 17-12-2026: alleen de webhooks antwoorden) |
| Anthropic | AI in de workflows | Anthropic Console (API-key alleen in n8n) |
| Telegram | Meldingen | bot @davidgenyn_n8n_bot |

**Tweestapsverificatie.** Bij onderstaande aanmeldingen vraagt het aanmelden naast het wachtwoord een code van zes cijfers uit de authenticator-app op de gsm.

| Aanmelding | Aan sinds | Reserve bij verlies van de gsm |
|---|---|---|
| GitHub | 16-12-2026 | Herstelcodes van GitHub |
| Cloudflare | 16-12-2026 | Noodcodes van Cloudflare; ook de code per e-mail staat aan |
| Vimexx-klantenpaneel | 16-12-2026 | De QR-code van het instellen (Vimexx geeft zelf geen noodcodes) |
| DirectAdmin (`web0172.zxcs.be:2222`) | 17-12-2026 | De sleutel van het instellen en vijf noodcodes van DirectAdmin |
| Webmail van info@weblotus.be | 17-12-2026 | Herstelcodes van de webmail |

De reserves liggen op papier, buiten de computer.

**Hoe DirectAdmin nu werkt.** De knop **Direct inloggen** in het Vimexx-klantenpaneel opent DirectAdmin zonder code (getest op 17-12-2026); het klantenpaneel zelf vraagt wel een code. De rechtstreekse aanmeldpagina van DirectAdmin, die voor iedereen op het internet bereikbaar is, vraagt een code. Aanmelden gebeurt daar met de naam van het hostingaccount, niet met een e-mailadres.

**Wat geen tweede stap heeft.** Mailprogramma's en n8n melden bij de mailbox aan via IMAP en SMTP, met alleen het wachtwoord. Daar bestaat geen code. De bescherming is een lang wachtwoord dat nergens anders gebruikt wordt. Hetzelfde geldt voor de FTP-accounts.

**n8n: geen tweestapsverificatie.** Bewuste keuze, omdat het aanmeldscherm van n8n alleen binnen het eigen netwerk bereikbaar is. De bescherming is het wachtwoord van het n8n-account.

---

## 12. Open punten

| Punt | Uitleg |
|---|---|
| Dell | De formulieren (6a en 6b) draaien op de Dell. De Dell is bedoeld om te testen. Voor de lancering moeten de workflows naar een server die altijd aan staat. De prijzen op de site werken al zonder Dell. |
| Privacypagina | `https://weblotus.be/privacy.html` is opgegeven bij Google (OAuth-app) maar moet nog gemaakt worden |
| Lancering | Hoofddomein van de standaardpagina van Vimexx naar de echte site, en `noindex` weghalen |
| DirectAdmin: API met wachtwoord | In DirectAdmin (Two-Step Authentication) staat "Allow API logins with the current User/password" nog aan. Programma's kunnen daardoor met alleen het wachtwoord opdrachten geven, zonder code. Uitzetten en daarna **Direct inloggen** en een upload vanuit GitHub testen; of Vimexx die toegang zelf gebruikt, is niet bekend. |
| n8n bijwerken | n8n draait op versie 2.41.3 (nagekeken op 17-12-2026) en loopt achter binnen reeks 2.x. Bijwerken binnen 2.x en het versienummer vastzetten, zodat het niet ongewild naar versie 3 springt. De opzet van de server en de open punten staan in de repo `n8n-portfolio`, hoofdstuk "Server: n8n op de Dell". |
| IPv6 | Geen AAAA-record voor de website (zie punt 2). Nakijken of de webserver de site over IPv6 aanbiedt en dan beslissen. |
| "vanaf" in de offertemail | Nakijken of de mail van 6b "vanaf" toont bij Basiswebsite en SEO/GEO |

---

## 13. Logboek: verhuis naar Vimexx (december 2026)

### Waarom

GitHub Pages kan geen beveiligingsheaders meesturen. De site scoorde daardoor **D** op securityheaders.com. Het hostingpakket bij Vimexx was al betaald en kan de headers wel meesturen. De verhuis kost niets extra.

### Wat er gedaan is

| Datum | Stap | Resultaat |
|---|---|---|
| 15-12-2026 | Geheime sleutel van Cloudflare Turnstile vernieuwd en in n8n gezet (projecten 6a en 6b) | Volgens Cloudflare blijft de oude sleutel na het vernieuwen nog twee uur geldig; daarna niet meer |
| 16-12-2026 | Scripts uit `index.html` en `offerte.html` naar `preview-x7k2/js/` verplaatst; `.htaccess` en de workflow toegevoegd | In de repo, commit `56212f5` |
| 16-12-2026 | Eerste run van de workflow | Mislukt zoals verwacht: de secrets bestonden nog niet |
| 16-12-2026 | FTP-account `github@weblotus.be` aangemaakt in DirectAdmin (keuze **Domain**) en drie secrets aangemaakt in GitHub | Gedaan door David |
| 16-12-2026 | `server-dir` in de workflow op `public_html/` gezet | Commit `2490477` |
| 16-12-2026, 20:17 | Tweede run van de workflow, met de hand gestart | Gelukt; de bestanden staan in `public_html` |
| 16-12-2026, 20:35 | DNS omgezet: A-record naar `185.220.172.65`, `www` naar weblotus.be; de vier GitHub-records en de oude CNAME verwijderd | Rond 20:47 gaven de naamservers de nieuwe records |
| 16-12-2026, 20:50 | Let's Encrypt-certificaat vernieuwd in DirectAdmin | Geldig tot 16-03-2027, AutoRenew Ja |
| 16-12-2026 | Force SSL aangezet in DirectAdmin | Aan |
| 16-12-2026, 20:51 | Scan op securityheaders.com | **A+**, alle zes headers aanwezig |
| 16-12-2026 | GitHub Pages uitgeschakeld en `CNAME` verwijderd; hulpbestand van de upload afgeschermd | Zie de commit van deze README |

De mailrecords (MX, SPF, DKIM, DMARC, `mail`, `pop`, `smtp`) zijn niet aangeraakt.

### Wat getest is

| Test | Resultaat |
|---|---|
| De zes pagina's laden vanaf de Vimexx-server | Ja, alle zes met status 200 en met de headers |
| De browser weigert niets door de Content-Security-Policy | Geen enkele weigering in de console |
| De prijzen verschijnen op de offertepagina | Ja |
| Het Turnstile-vakje staat op de pagina | Ja |
| https met geldig certificaat op weblotus.be | Ja |
| Contactformulier en prijsindicatie echt verstuurd (getest door David, 16-12-2026) | Ja; de twee mails kwamen om 21:44 en 21:45 aan in de inbox van Gmail |
| Mail naar en vanaf info@weblotus.be na de verhuis (getest door David, 16-12-2026) | Werkt; zie "Testmail in spam" hieronder |
| `http://` stuurt door naar `https://` (getest door David, 16-12-2026) | Ja |

### Wat niet getest is (op 16-12-2026)

| Test | Opmerking |
|---|---|
| Of de getoonde prijzen uit de Google Sheet komen of de ingebouwde standaardwaarden zijn | Niet nagekeken |

### Testmail in spam

Een testmail vanuit de webmail van info@weblotus.be naar Gmail (16-12-2026, 21:47) kwam in de spammap terecht. Die mail had als onderwerp "test", een lege inhoud en geen afzendernaam.

| Controle bij Gmail | Resultaat |
|---|---|
| SPF | PASS |
| DKIM | PASS |
| DMARC | PASS |
| Reden die Gmail gaf | "Dit bericht lijkt op berichten die in het verleden als spam zijn geïdentificeerd." |

De instellingen van het domein zijn dus in orde; de reden was de inhoud van de mail. De mails van de formulieren (n8n, zelfde afzender) kwamen op 15-12 en 16-12-2026 alle vier in de inbox, ook met drie keer PASS. Een gewone mail met echte tekst vanuit de webmail is niet getest.

### Lettertype Exo 2 (opgelost op 16-12-2026)

De zes pagina's vroegen `fonts/exo2-400.woff2` op, maar dat bestand heeft nooit in de repo gestaan. Elke pagina gaf daardoor een fout (404). De browser toonde de titels al die tijd in het reservelettertype Segoe UI.

De verwijzing (`@font-face`) is uit de zes pagina's gehaald. De site ziet er hetzelfde uit als voordien en de fout is weg. Wil je Exo 2 later toch gebruiken, zet dan het bestand in `preview-x7k2/fonts/` en plaats het blok `@font-face` terug.

### Terugdraaien naar GitHub Pages

Alleen nodig als Vimexx niet werkt. De site komt dan terug zonder beveiligingsheaders.

| Stap | Wat |
|---|---|
| 1 | In DirectAdmin → DNS: het A-record `weblotus.be.` → `185.220.172.65` verwijderen en de vier A-records naar `185.199.108.153`, `185.199.109.153`, `185.199.110.153` en `185.199.111.153` terugzetten |
| 2 | `www` CNAME terugzetten naar `davidgenyn.github.io.` |
| 3 | In deze repo: Settings → Pages → opnieuw publiceren vanaf `main`, en bij Custom domain `weblotus.be` invullen (GitHub maakt het bestand `CNAME` dan opnieuw aan) |
| 4 | Ongeveer tien minuten wachten tot de DNS doorgekomen is |

Na het terugdraaien kan het certificaat op Vimexx niet meer vernieuwen; dat is dan niet nodig, want GitHub levert het zijne.

