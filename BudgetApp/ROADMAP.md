# Mijn Budget – roadmap

Dec 16, 2026 · @Maxim

## Overzicht

Mijn Budget wordt een gratis app voor gsm en tablet met twee tabbladen: Inkomsten en Uitgaven. Je geeft elke inkomst en uitgave in met een datum. Uitgaven bekijk je per jaar, maand of dag, met een grafiek en een verdeling per categorie. De gegevens staan in een database, zodat elk toestel hetzelfde toont.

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

- [x] Visual Studio Code installeren (code.visualstudio.com)
- [x] Node.js installeren, de LTS-versie (nodejs.org)
- [x] GitHub-account aanmaken (github.com)
- [x] GitHub Desktop installeren en aanmelden met je GitHub-account
- [x] Aanmelden bij Firebase met je Google-account (console.firebase.google.com)
- [x] De link naar je Figma-ontwerp delen met Claude

**Klaar als:** in VS Code het commando `node -v` een versienummer toont, en GitHub Desktop je account kent.

## Fase 1 – Project opzetten en online zetten ✅

We maken een leeg React-project en zetten het meteen online. Zo weten we vanaf dag 1 dat publiceren werkt.

- [x] Nieuw project maken met Vite en React
- [x] Project openen in VS Code en lokaal starten met `pnpm dev`
- [x] Repository `BudgetApp` op GitHub aanmaken (openbaar, dat is nodig voor gratis GitHub Pages)
- [x] Automatisch publiceren instellen met GitHub Actions
- [x] GitHub Pages aanzetten: Settings → Pages → Source: GitHub Actions

**Klaar als:** `moonzes.github.io/BudgetApp` een eerste testscherm toont op je gsm.

**Wie doet wat:** Claude schrijft de bestanden; jij zet ze met GitHub Desktop online.

## Fase 2 – Figma-design omzetten naar schermen ✅

We bouwen de schermen uit je Figma-ontwerp, eerst met nepgegevens, nog zonder database. Zo kun je het uitzicht goedkeuren voor we verder gaan.

- [x] Kleuren, lettertypes en afstanden uit Figma overnemen als vaste stijlen
- [x] Tabbalk met twee tabbladen: Inkomsten en Uitgaven
- [x] Uitgaven per periode kiezen: Jaarlijks, Maandelijks, Dagelijks
- [x] Overzichtskaart met totaal en grafiek per periode
- [x] Lijsten: bijschrijvingen, uitgaven per categorie en transacties per dag
- [x] Formulier om een boeking toe te voegen, te wijzigen of te verwijderen
- [x] Controleren op je eigen gsm (smal) en tablet (breed)

**Klaar als:** de online versie er op gsm en tablet uitziet zoals in Figma.

**Nodig:** de link naar je Figma-bestand.

## Fase 3 – Firebase: aanmelden en database ✅

We koppelen de app aan Firebase. Je meldt je aan met Google, en alleen jij ziet je gegevens.

- [x] Firebase-project `budgetapp-5ea83` aanmaken, zonder Google Analytics
- [x] Web-app registreren en de `firebaseConfig` aan Claude doorgeven
- [x] Authentication → Google als aanmeldmethode inschakelen
- [x] `moonzes.github.io` toevoegen bij Geautoriseerde domeinen
- [x] Firestore-database maken in regio `europe-west1` (België)
- [x] Beveiligingsregels uit `firestore.rules` plaatsen: elke gebruiker leest en schrijft alleen zijn eigen gegevens
- [x] Aanmeldscherm in de app bouwen

Elke boeking wordt bewaard met: soort (inkomst of uitgave), omschrijving, bedrag, categorie, datum en tijd.

**Klaar als:** je kunt aanmelden op gsm en tablet, en een testitem op het ene toestel verschijnt op het andere.

## Fase 4 – Functies per tabblad en overzicht

De schermen gaan nu echt werken met je eigen gegevens.

- [x] Boeking toevoegen, wijzigen en verwijderen bewaren in Firebase, met bevestiging bij verwijderen
- [x] Bedragen in euro, met komma als decimaalteken (bv. 49,99)
- [ ] Totalen en grafieken per jaar, maand en dag kloppen met je eigen gegevens
- [x] Verdeling per categorie, met percentage van het totaal
- [x] Jaarlijkse uitgaven: in de maandweergave ÷ 12 verdeeld over het kalenderjaar
- [x] Bladeren naar vorige en volgende periodes

**Klaar als:** je echte inkomsten en uitgaven van een maand erin staan en de totalen kloppen met je eigen berekening.

## Fase 5 – PWA: installeren op gsm en tablet ✅

De website wordt een app op je beginscherm, die ook offline werkt.

- [x] App-icoon maken in drie formaten (180, 192 en 512 pixels)
- [x] Manifest toevoegen: naam, kleuren, schermvullend openen
- [x] Offline werken: gegevens lokaal bewaren en later synchroniseren
- [x] Installeren op iPhone/iPad: Safari → deelknop → Zet op beginscherm
- [x] Installeren op Android: Chrome → menu → App installeren

**Klaar als:** de app vanaf het beginscherm opent zonder adresbalk, en een item dat je in vliegtuigmodus toevoegt later op je andere toestel verschijnt.

## Fase 6 – Testen en afwerken

We lopen alles na voor je de app elke dag gebruikt.

- [ ] Alle knoppen testen op gsm en tablet
- [x] Lege toestand: wat zie je zonder gegevens?
- [x] Foutmeldingen in duidelijk Nederlands (geen internet, opslaan mislukt)
- [x] Donkere modus: niet in het ontwerp, app blijft altijd licht
- [ ] Afmelden en opnieuw aanmelden: gegevens nog aanwezig?
- [x] Back-up: export van al je gegevens naar een bestand (Excel)

**Klaar als:** je een week lang de app gebruikt zonder dat er iets misloopt.

## Later

Ideeën voor na de eerste versie. Kies er zelf uit wat je nuttig vindt.

- Vaste kosten die elke maand of elk jaar vanzelf terugkomen
- Bovenaan tonen wat er elke maand overblijft
- Herinnering een maand voor een jaarlijkse betaling
- Eigen categorieën toevoegen en beheren
- Extra tabblad, bijvoorbeeld voor spaardoelen
- Back-up terugzetten vanuit een bestand
