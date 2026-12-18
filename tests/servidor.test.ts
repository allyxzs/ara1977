import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { graficoSvg } from "../src/grafico.ts";

test("health, demo and main endpoint", async () => {
  const server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara1977");
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.ok(demo && typeof demo === "object");
    const post = await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ variety: "orange", kg: 3, month: 2, method: "juice" }),
    });
    assert.equal(post.status, 200);
    const bad = await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: "{}",
    });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
