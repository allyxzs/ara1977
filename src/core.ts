// Citrus season planner core: season, yields and preservation shelf life.

interface Variety {
  months: number[]; juiceMlPerKg: number; zestGPerKg: number;
  acidity: number; fruitG: number;
}

const VARIETIES: Record<string, Variety> = {
  lemon:      { months: [11, 12, 1, 2, 3], juiceMlPerKg: 350, zestGPerKg: 60, acidity: 5, fruitG: 120 },
  lime:       { months: [5, 6, 7, 8, 9], juiceMlPerKg: 320, zestGPerKg: 45, acidity: 5, fruitG: 70 },
  orange:     { months: [12, 1, 2, 3, 4], juiceMlPerKg: 420, zestGPerKg: 55, acidity: 3, fruitG: 180 },
  grapefruit: { months: [11, 12, 1, 2, 3], juiceMlPerKg: 380, zestGPerKg: 70, acidity: 4, fruitG: 350 },
  tangerine:  { months: [11, 12, 1, 2], juiceMlPerKg: 360, zestGPerKg: 50, acidity: 3, fruitG: 110 },
  yuzu:       { months: [10, 11, 12], juiceMlPerKg: 180, zestGPerKg: 90, acidity: 5, fruitG: 90 },
  bergamot:   { months: [11, 12, 1, 2], juiceMlPerKg: 200, zestGPerKg: 80, acidity: 4, fruitG: 150 },
  pomelo:     { months: [11, 12, 1, 2], juiceMlPerKg: 300, zestGPerKg: 85, acidity: 3, fruitG: 900 },
};

const SHELF_LIFE: Record<string, number> = {
  juice: 180, zest_freeze: 180, marmalade: 365, preserved_salt: 180, freeze_slices: 90,
};

export interface MainInput {
  variety: string; kg: number; month: number; method: string;
}

export interface MainResult {
  variety: string; season_status: string; fruits_estimate: number;
  juice_ml: number; zest_g: number; jars_250ml: number;
  shelf_life_days: number; acidity: number; warnings: string[];
}

export function demoInput(): MainInput {
  return { variety: "lemon", kg: 2, month: 1, method: "marmalade" };
}

export function buildMain(input: MainInput): MainResult {
  const v = VARIETIES[input.variety];
  if (!v) throw new Error("unknown variety: " + input.variety);
  if (!(input.kg > 0) || input.kg > 100) throw new Error("kg must be between 0 and 100");
  if (!Number.isInteger(input.month) || input.month < 1 || input.month > 12)
    throw new Error("month must be an integer 1-12");
  if (!(input.method in SHELF_LIFE)) throw new Error("invalid method: " + input.method);

  const inSeason = v.months.includes(input.month);
  const warnings: string[] = ["zest_first"];
  if (!inSeason) warnings.push("out_of_season");
  if (input.method === "zest_freeze" || input.method === "marmalade" || input.method === "freeze_slices")
    warnings.push("waxed_zest");
  if (input.method === "preserved_salt") {
    warnings.push("salt_cure");
    if (input.variety !== "lemon" && input.variety !== "lime") warnings.push("salt_only");
  }
  if (input.method === "marmalade") warnings.push("marmalade_seal");
  if (input.method === "juice") warnings.push("juice_cubes");

  return {
    variety: input.variety,
    season_status: inSeason ? "in_season" : "out_of_season",
    fruits_estimate: Math.round((input.kg * 1000) / v.fruitG),
    juice_ml: Math.round(v.juiceMlPerKg * input.kg),
    zest_g: Math.round(v.zestGPerKg * input.kg),
    jars_250ml: input.method === "marmalade" ? Math.floor((input.kg * 850) / 250) : 0,
    shelf_life_days: SHELF_LIFE[input.method],
    acidity: v.acidity,
    warnings,
  };
}
