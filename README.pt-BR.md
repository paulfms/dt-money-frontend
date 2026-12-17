# DT Money

[English](./README.md) · **Português** · [Demonstração](https://paulfms.github.io/dt-money-frontend/)

## Sobre

Registre entradas e saídas, pesquise na lista de transações e compare os totais. A demonstração começa com seis transações de exemplo e salva novos registros neste navegador. Limpar os dados do site remove os seus registros.

## Capturas em diferentes dispositivos

![DT Money · Desktop](./docs/screenshots/desktop.jpg)

| Tablet | Celular |
| --- | --- |
| ![DT Money · Tablet](./docs/screenshots/tablet.jpg) | ![DT Money · Celular](./docs/screenshots/mobile.jpg) |

## Tecnologias e estrutura

| Local | Responsabilidade |
| --- | --- |
| [`src/contexts/TransactionsContext.tsx`](./src/contexts/TransactionsContext.tsx) | O contexto React carrega as transações e atualiza a busca ativa após um novo cadastro. |
| [`src/lib/transactions.ts`](./src/lib/transactions.ts) | A versão do Pages usa localStorage. No desenvolvimento local, o Axios consulta e grava as transações via JSON Server. |
| [`src/hooks/useSummary.ts`](./src/hooks/useSummary.ts) | Calcula os valores dos cartões de resumo a partir das transações carregadas na interface. |

[Notas e agradecimentos originais do projeto](https://github.com/paulfms/dt-money-frontend/blob/496e43224c930950b743f1de38b4e869569dd80e/README.md)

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

Para testar a versão do Pages localmente, execute `npm ci`, `npm run build:pages` e depois `npm run preview`.
