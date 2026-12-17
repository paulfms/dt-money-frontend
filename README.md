# DT Money

**English** · [Português](./README.pt-BR.md) · [Live demo](https://paulfms.github.io/dt-money-frontend/)

## About

Record income and expenses, search the transaction list, and compare incoming and outgoing totals. The demo starts with six sample transactions and saves new entries in this browser. Clearing site data removes your entries.

## Screenshots across devices

![DT Money · Desktop](./docs/screenshots/desktop.jpg)

| Tablet | Mobile |
| --- | --- |
| ![DT Money · Tablet](./docs/screenshots/tablet.jpg) | ![DT Money · Mobile](./docs/screenshots/mobile.jpg) |

## Technologies and structure

| Location | Responsibility |
| --- | --- |
| [`src/contexts/TransactionsContext.tsx`](./src/contexts/TransactionsContext.tsx) | React context loads transactions and refreshes the active search after a new entry. |
| [`src/lib/transactions.ts`](./src/lib/transactions.ts) | The Pages build uses localStorage. In local development, Axios reads and writes transactions through JSON Server. |
| [`src/hooks/useSummary.ts`](./src/hooks/useSummary.ts) | Derives the summary cards from the transactions currently loaded in the interface. |

[Original project notes and acknowledgments](https://github.com/paulfms/dt-money-frontend/blob/496e43224c930950b743f1de38b4e869569dd80e/README.md)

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

To try the standalone Pages build locally, run `npm ci`, `npm run build:pages`, then `npm run preview`.
