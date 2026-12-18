# ara1977 · Citrus Season Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Raspas primeiro, suco depois, nada desperdiçado — planejado por estação.**

## O que faz

Planeja um lote de cítricos por variedade, peso, mês e método de conservação: se está na estação (guia do hemisfério norte), contagem estimada de frutas, rendimentos de suco e raspas, potes de geleia e validade para suco, raspas congeladas, geleia, conserva no sal e fatias congeladas.

## Demo (determinística, offline)

```bash
./bin/ara1977 demo
./bin/ara1977 plan exemplo/citrus.json
```

```json
{
  "variety": "lemon",
  "season_status": "in_season",
  "fruits_estimate": 17,
  "juice_ml": 700,
  "zest_g": 120,
  "jars_250ml": 6,
  "shelf_life_days": 365,
  "acidity": 5,
  "warnings": [
    "zest_first",
    "waxed_zest",
    "marmalade_seal"
  ]
}
```

![Print](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1977 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1977 serve        # http://127.0.0.1:19770
./bin/ara1977 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1977","porta":19770}` |
| `GET /api/demo` | resultado determinístico da demo |
| `POST /api/plan` | cálculo principal, corpo JSON como `exemplo/citrus.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos do núcleo, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: escuta só em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

Os meses de estação são um guia do hemisfério norte — colheitas locais variam por clima e cultivar, e as estações do hemisfério sul são aproximadamente invertidas. Rendimentos são estimativas de cozinha. Para raspas, lave bem a fruta e prefira sem cera/orgânica. Geleias e conservas devem seguir receita testada, com potes esterilizados e vedação correta; refrigere depois de abrir e descarte qualquer coisa com mofo ou cheiro estranho. Cítricos conservados no sal precisam de semanas de cura antes do uso.

## Licença

MIT © 2026 allyxzs.
