# Mijn Budget – roadmap

Dec 16, 2026 · @Maxim

## Overzicht

Mijn Budget wordt een gratis app voor gsm en tablet met drie tabbladen: Inkomsten, Maandelijkse uitgaven en Jaarlijkse uitgaven. Bovenaan staat wat er elke maand overblijft. De gegevens staan in een database, zodat elk toestel hetzelfde toont.

| Onderdeel                    | Programma                    | Kost   |
| ---------------------------- | ---------------------------- | ------ |
| Code schrijven               | Visual Studio Code           | gratis |
| App draaien en bouwen        | Node.js, React, Vite         | gratis |
| Code bewaren                 | GitHub en GitHub Desktop     | gratis |
| App online zetten            | GitHub Pages                 | gratis |
| Database en aanmelden        | Firebase (Spark-abonnement)  | gratis |
| Installeren op gsm en tablet | PWA via “Zet op beginscherm” | gratis |
| Design                       | Figma                        | gratis |

Elke fase eindigt met een controle: pas als die lukt, gaan we naar de volgende. Zo zie je na elke fase iets werkends, en vinden we fouten vroeg.

## Fase 0 – Voorbereiding

Je zet alles klaar op je computer en maakt de accounts aan. Reken op ongeveer een uur.

- [ ] Visual Studio Code installeren (code.visualstudio.com)
- [ ] Node.js installeren, de LTS-versie (nodejs.org)
- [ ] GitHub-account aanmaken (github.com)
- [ ] GitHub Desktop installeren en aanmelden met je GitHub-account
- [ ] Aanmelden bij Firebase met je Google-account (console.firebase.google.com)
- [ ] De link naar je Figma-ontwerp delen met Claude

**Klaar als:** in VS Code het commando `node -v` een versienummer toont, en GitHub Desktop je account kent.

## Fase 1 – Project opzetten en online zetten

We maken een leeg React-project en zetten het meteen online. Zo weten we vanaf dag 1 dat publiceren werkt.

- [ ] Nieuw project maken met Vite en React
- [ ] Project openen in VS Code en lokaal starten met `npm run dev`
- [ ] Repository `mijn-budget` op GitHub aanmaken (openbaar, dat is nodig voor gratis GitHub Pages)
- [ ] Automatisch publiceren instellen met GitHub Actions
- [ ] GitHub Pages aanzetten: Settings → Pages → Source: GitHub Actions

**Klaar als:** `jouwnaam.github.io/mijn-budget` een eerste testscherm toont op je gsm.

**Wie doet wat:** Claude schrijft de bestanden; jij zet ze met GitHub Desktop online.

## Fase 2 – Figma-design omzetten naar schermen

We bouwen de schermen uit je Figma-ontwerp, eerst met nepgegevens, nog zonder database. Zo kun je het uitzicht goedkeuren voor we verder gaan.

- [ ] Kleuren, lettertypes en afstanden uit Figma overnemen als vaste stijlen
- [ ] Tabbalk met de drie tabbladen: Inkomsten, Maandelijks, Jaarlijks
- [ ] Overzicht bovenaan: wat er per maand overblijft
- [ ] Lijst met items per tabblad
- [ ] Formulier om een item toe te voegen of te wijzigen
- [ ] Controleren op gsm (smal) en tablet (breed)

**Klaar als:** de online versie er op gsm en tablet uitziet zoals in Figma.

**Nodig:** de link naar je Figma-bestand.

## Fase 3 – Firebase: aanmelden en database

We koppelen de app aan Firebase. Je meldt je aan met Google, en alleen jij ziet je gegevens.

- [ ] Firebase-project `mijn-budget` aanmaken, zonder Google Analytics
- [ ] Web-app registreren en de `firebaseConfig` aan Claude doorgeven
- [ ] Authentication → Google als aanmeldmethode inschakelen
- [ ] `jouwnaam.github.io` toevoegen bij Geautoriseerde domeinen
- [ ] Firestore-database maken in regio `europe-west1` (België)
- [ ] Beveiligingsregels plaatsen: elke gebruiker leest en schrijft alleen zijn eigen gegevens
- [ ] Aanmeldscherm in de app bouwen

Elk item wordt bewaard met: soort (inkomst, maand of jaar), omschrijving, bedrag, categorie en, bij jaarlijkse kosten, de maand waarin je betaalt.

**Klaar als:** je kunt aanmelden op gsm en tablet, en een testitem op het ene toestel verschijnt op het andere.

## Fase 4 – Functies per tabblad en overzicht

De schermen gaan nu echt werken met je eigen gegevens.

- [ ] Item toevoegen, wijzigen en verwijderen, met bevestiging bij verwijderen
- [ ] Bedragen in euro, met komma als decimaalteken (bv. 49,99)
- [ ] Totaal per tabblad
- [ ] Jaarlijkse kosten: bedrag per jaar ÷ 12 tonen, plus “te betalen over X maanden”
- [ ] Overzicht: inkomsten − maandelijkse uitgaven − jaarlijkse uitgaven ÷ 12
- [ ] Lijsten groeperen per categorie

**Klaar als:** je echte inkomsten en vaste kosten erin staan en het bedrag “over per maand” klopt met je eigen berekening.

## Fase 5 – PWA: installeren op gsm en tablet

De website wordt een app op je beginscherm, die ook offline werkt.

- [ ] App-icoon maken in drie formaten (180, 192 en 512 pixels)
- [ ] Manifest toevoegen: naam, kleuren, schermvullend openen
- [ ] Offline werken: gegevens lokaal bewaren en later synchroniseren
- [ ] Installeren op iPhone/iPad: Safari → deelknop → Zet op beginscherm
- [ ] Installeren op Android: Chrome → menu → App installeren

**Klaar als:** de app vanaf het beginscherm opent zonder adresbalk, en een item dat je in vliegtuigmodus toevoegt later op je andere toestel verschijnt.

## Fase 6 – Testen en afwerken

We lopen alles na voor je de app elke dag gebruikt.

- [ ] Alle knoppen testen op gsm en tablet
- [ ] Lege toestand: wat zie je zonder gegevens?
- [ ] Foutmeldingen in duidelijk Nederlands (geen internet, opslaan mislukt)
- [ ] Donkere modus controleren, als je ontwerp die heeft
- [ ] Afmelden en opnieuw aanmelden: gegevens nog aanwezig?
- [ ] Back-up: export van al je gegevens naar een bestand

**Klaar als:** je een week lang de app gebruikt zonder dat er iets misloopt.

## Later

Ideeën voor na de eerste versie. Kies er zelf uit wat je nuttig vindt.

- Grafiek van je uitgaven per categorie
- Herinnering een maand voor een jaarlijkse betaling
- Eigen categorieën toevoegen en beheren
- Extra tabblad, bijvoorbeeld voor spaardoelen
- Export naar Excel
