# Piratskattejakt

*Fyll skattekisten. Bli en legende på de sju hav.*

## Hva er dette?

Piratskattejakt er en nettapp for personlig økonomi med pirattema. Du fører inn inntekter og utgifter, sparer mot mål og blir en legendarisk pirat. Skipet ditt vokser og graden din stiger for hver måned du når målet. Alle dataene lagres kun i nettleseren din (localStorage). Du trenger ingen konto.

Prosjektet er laget som sluttoppgave i modul 3 på Kodehode, med temaet gamification.

## Prøv appen

https://siannon91.github.io/pirat-okonomi/

Trykk **Last inn demo** på startsiden for å prøve en ferdig reise med eksempeldata.

## Slik fungerer det

Skatten din ligger på tre kontoer:

- **Dobloner**: penger i banken
- **Gullbarrer**: kontanter
- **Edelstener**: andre kontoer eller nødfond

Hver måned går gjennom disse stegene:

1. **Forberedelse i havnen:** Du setter månedens mål og sjekker de faste postene.
2. **Seilas:** Du fører inn inntekter og utgifter hver dag. Du kan velge et tema for hver utgift eller inntekt, og får en animasjon med skipet.
3. **Månedens slutt:** Du teller skatten og skriver inn saldoen du har nå.
4. **Månedens resultat:** Når du når målet, stiger du i grad og skipet får en ny del. Hvis ikke, beholder du graden din.

Hvilken pirat du spiller, velger du i starten: Kvinne eller Mann.

## Funksjoner

- Tre kontoer, og overføring mellom dem
- Månedens mål og **Det store byttet** (langsiktig mål)
- 15 grader, fra Landkrabbe til Legendarisk pirat, med en ny del på skipet for hver grad
- **Jolly Roger-skatten**: et ekstra mål du kan sette før du er ferdig med de andre
- **Ny skattejakt**: et nytt mål som du kan sette hver gang du er blitt en legende
- Faste poster som kommer tilbake hver måned
- Temaer med animasjon: Krakenen, Marinens skip, Tavernaen, Spøkelsesskipet, Sirenene, Skatteøya, Vraket med skatt, Papegøyen, Havgudens gunst og Kjøpmannen fra Østen
- Prognose for månedens slutt (kikkerten)
- Rutekart (kalender) og Loggbok med alle hendelser
- Demo-modus med knapper for å gå én dag eller en måned frem

## Teknologi

- React og Vite (JavaScript)
- useState, useEffect og Context
- localStorage for lagring
- CSS med container query-enheter (cqw) slik at alt skalerer
- GitHub Pages (gh-pages)

## Slik kjører du prosjektet

Du trenger Node.js.

1. Last ned prosjektet: `git clone https://github.com/siannon91/pirat-okonomi.git`
2. Gå inn i mappen og installer: `npm install`
3. Start utviklingsserveren: `npm run dev`
4. Åpne `http://localhost:5173/pirat-okonomi/` i nettleseren

Publisere på GitHub Pages: `npm run deploy`

## Slik tester du

Trykk **Last inn demo** på startsiden. Bruk knappene nederst for å gå én dag eller én måned frem (**+1 dag**, **Neste måned**) og **Nullstill** for å starte demoen på nytt. Test blant annet: føre inn en utgift og en inntekt med og uten tema, overføring mellom kontoer, å stenge en måned og å nå målet.

## Kjente begrensninger

- Dataene lagres kun i nettleseren. Sletter du nettleserdata, forsvinner alt.
- Appen er laget for PC (1920 × 1080). Det finnes ingen mobilversjon.
- Én bruker per nettleser. Ingen synkronisering og ingen kobling til banken.

## Neste steg

- Mobilversjon
- Oversikt over alle månedene
- Klikkbar «Ettersøkt»-plakat for den legendariske piraten

## Grafikk

Bildene (skip, avatarer, temaer og bakgrunner) er laget med Gemini og tilpasset til prosjektet.

## Tips til skjermen

Appen er laget for en skjerm på 1920 × 1080. På mindre skjermer kan du få en vannrett rullefelt.