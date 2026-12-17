# DT Money

**English** · [Português](./README.pt-BR.md)

## About

Record income and expenses, search the transaction list, and compare incoming and outgoing totals. A local JSON API keeps entries between visits.

## Screenshots across devices

![DT Money · Desktop](./docs/screenshots/desktop.jpg)

| Tablet | Mobile |
| --- | --- |
| ![DT Money · Tablet](./docs/screenshots/tablet.jpg) | ![DT Money · Mobile](./docs/screenshots/mobile.jpg) |

## Technologies and structure

| Location | Responsibility |
| --- | --- |
| [`src/contexts/TransactionsContext.tsx`](./src/contexts/TransactionsContext.tsx) | React context fetches and creates transactions through Axios. JSON Server stores entries in server.json. |
| [`src/hooks/useSummary.ts`](./src/hooks/useSummary.ts) | Derives the summary cards from the transactions currently loaded in the interface. |

[Original project notes and acknowledgments](https://github.com/paulfms/projeto-react-dt-money-frontend/blob/496e43224c930950b743f1de38b4e869569dd80e/README.md)

## How to test locally

Use Node.js 22 and npm. JSON Server listens on port 3000.

In one terminal, start the local API.

```sh
npm ci
npm run dev:server
```

In a second terminal, start the interface and open the address printed by the development server.

```sh
npm run dev
```
