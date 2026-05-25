# Väderapp

En webbapplikation byggd med React och Vite som hämtar live-väderdata och visar det på ett snyggt sätt. Projektet är en del av en kursuppgift.

## Om projektet

Jag ville bygga något praktiskt som faktiskt används i vardagen, så jag valde en väderapp. Man kan söka efter vilken stad som helst i världen och se aktuellt väder, eller spara sina favoritstäder för snabb åtkomst.

Väderdata hämtas från [Open-Meteo](https://open-meteo.com) som är ett gratis och öppet API utan behov av API-nyckel, vilket gjorde det enkelt att komma igång.

## Funktioner

- Sök efter valfri stad i världen
- Sex utvalda städer med live-temperatur på startsidan
- Detaljerad väderdata: temperatur, känns som, luftfuktighet, vind, nederbörd, soluppgång och solnedgång
- Timsvis prognos för de kommande 8 timmarna
- Spara favoritstäder och navigera snabbt mellan dem

## Sidor

Appen har tre sidor byggda med React Router:

- `/` – Startsida med sökning och utvalda städer
- `/weather` – Väderdetaljer för vald stad
- `/favorites` – Dina sparade städer

## Teknik

- React 19
- Vite
- React Router
- Open-Meteo API

## Starta projektet

```bash
npm install
npm run dev
```

Öppna sedan `http://localhost:5173` i webbläsaren.
