// node --test fusion.test.mjs (Node 24). No model calls.
import test from "node:test";
import assert from "node:assert/strict";
import fusion from "./index.ts";

const astra = { provider: "openai-codex", id: "gpt-6.3-astra" };
const sol = { provider: "openai-codex", id: "gpt-6.2-sol" };
const ctx = { modelRegistry: {
  find: (provider, id) => [astra, sol].find(m => m.provider === provider && m.id === id),
} };
const registered = [];
fusion({ registerVirtualModel: entry => registered.push(entry) });
const [entry] = registered;

test("only one native selection, with two levels and no commands or hooks", () => {
  assert.equal(registered.length, 1);
  assert.equal(`${entry.provider}/${entry.id}`, "ss/fusion");
  assert.deepEqual(entry.thinkingLevels, ["medium", "high"]);
});

test("each prompt uses the chosen level, independent of earlier turns", () => {
  for (const [thinkingLevel, model] of [["high", astra], ["medium", sol]]) {
    const previous = { model: model === sol ? astra : sol };
    const request = { reason: "user", thinkingLevel, previous };
    assert.deepEqual(entry.route(request, ctx), { model, thinkingLevel });
    assert.deepEqual(entry.route({ ...request, reason: "direct" }, ctx), { model, thinkingLevel });
  }
});

test("tool follow-ups use the previous dispatch and retries use the failed one", () => {
  const previous = { model: sol, thinkingLevel: "medium" };
  const failed = { model: astra, thinkingLevel: "high", message: { errorMessage: "429" } };
  assert.deepEqual(entry.route({ reason: "continuation", previous, thinkingLevel: "high" }, ctx), previous);
  assert.deepEqual(entry.route({ reason: "retry", previous, failed, thinkingLevel: "medium" }, ctx),
    { model: astra, thinkingLevel: "high" });
});

test("an unrelated response in the conversation cannot become a Fusion route", () => {
  for (const model of [{ ...astra, provider: "other" }, { ...sol, id: "other" }]) {
    const request = { reason: "continuation", previous: { model }, thinkingLevel: "medium" };
    assert.deepEqual(entry.route(request, ctx), { model: sol, thinkingLevel: "medium" });
  }
});

test("unavailable targets fail visibly without trying another model", () => {
  const seen = [];
  const empty = { modelRegistry: { find: (provider, id) => { seen.push([provider, id]); } } };
  assert.throws(() => entry.route({ reason: "user", thinkingLevel: "high" }, empty), /openai-codex\/gpt-6\.3-astra/);
  assert.deepEqual(seen, [[astra.provider, astra.id]]);
});
