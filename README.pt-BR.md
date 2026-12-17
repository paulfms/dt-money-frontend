# DT Money

[English](./README.md) · **Português**

## Sobre

Registre entradas e saídas, pesquise na lista de transações e compare os totais. Uma API JSON local conserva os registros entre visitas.

## Capturas em diferentes dispositivos

![DT Money · Desktop](./docs/screenshots/desktop.jpg)

| Tablet | Celular |
| --- | --- |
| ![DT Money · Tablet](./docs/screenshots/tablet.jpg) | ![DT Money · Celular](./docs/screenshots/mobile.jpg) |

## Tecnologias e estrutura

| Local | Responsabilidade |
| --- | --- |
| [`src/contexts/TransactionsContext.tsx`](./src/contexts/TransactionsContext.tsx) | O contexto React consulta e cria transações via Axios. O JSON Server persiste os registros em server.json. |
| [`src/hooks/useSummary.ts`](./src/hooks/useSummary.ts) | Calcula os valores dos cartões de resumo a partir das transações carregadas na interface. |

[Notas e agradecimentos originais do projeto](https://github.com/paulfms/projeto-react-dt-money-frontend/blob/496e43224c930950b743f1de38b4e869569dd80e/README.md)

## Como testar localmente

Use Node.js 22 e npm. O JSON Server usa a porta 3000.

Em um terminal, inicie a API local.

```sh
npm ci
npm run dev:server
```

Em outro terminal, inicie a interface e abra o endereço indicado pelo servidor de desenvolvimento.

```sh
npm run dev
```
