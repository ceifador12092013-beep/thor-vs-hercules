// Valida todas as cenas com o próprio motor (parseScene + compileScene)
// ANTES de renderizar — pega erro de script tipo "face needs a getUp
// first" (personagem caído sem getUp) e grab/release inválido aqui, não
// no meio do render no GitHub Actions.
import { readFileSync, readdirSync } from "node:fs";
import { parseScene, compileScene, parseToon } from "@anime-studio/core";
const assets = { characters: {
  thor: parseToon(JSON.parse(readFileSync("thor.toon.json", "utf8"))),
  hercules: parseToon(JSON.parse(readFileSync("hercules.toon.json", "utf8"))),
}};
let ok = 0;
for (const f of readdirSync(".").filter(x => x.endsWith(".scene.json")).sort()) {
  const doc = parseScene(JSON.parse(readFileSync(f, "utf8")), assets);
  const compiled = compileScene(doc, assets);
  console.log(f, "OK", compiled.warnings?.length ? `warnings=${JSON.stringify(compiled.warnings)}` : "");
  ok++;
}
console.log(`compiled ${ok} scenes OK`);
