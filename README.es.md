# ara1977 · Citrus Season Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Ralladura primero, zumo después, nada desperdiciado — planificado por temporada.**

## Qué hace

Planifica un lote de cítricos por variedad, peso, mes y método de conservación: si está en temporada (guía del hemisferio norte), recuento estimado de frutas, rendimientos de zumo y ralladura, frascos de mermelada y vida útil para zumo, ralladura congelada, mermelada, conserva en sal y rodajas congeladas.

## Demo (determinista, sin conexión)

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

![Captura](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1977 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1977 serve        # http://127.0.0.1:19770
./bin/ara1977 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1977","porta":19770}` |
| `GET /api/demo` | resultado determinista de la demo |
| `POST /api/plan` | cálculo principal, cuerpo JSON como `exemplo/citrus.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos del núcleo, la validación, el determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local-first: escucha solo en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

Los meses de temporada son una guía del hemisferio norte: las cosechas locales varían por clima y cultivar, y las temporadas del hemisferio sur son aproximadamente inversas. Los rendimientos son estimaciones de cocina. Para la ralladura, lava bien la fruta y prefiere sin cera/orgánica. Las mermeladas y conservas deben seguir una receta probada, con frascos esterilizados y sellado correcto; refrigera tras abrir y desecha todo lo que tenga moho u olor raro. Los cítricos en sal necesitan semanas de curado antes de usarse.

## Licencia

MIT © 2026 allyxzs.
