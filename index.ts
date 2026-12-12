import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const provider = "openai-codex";
const astra = "gpt-6.3-astra";
const sol = "gpt-6.2-sol";

export default function fusion(pi: ExtensionAPI) {
  pi.registerVirtualModel({
    provider: "ss",
    id: "fusion",
    name: "Fusion",
    thinkingLevels: ["medium", "high"],
    route(request, ctx) {
      // Let Pi retry or finish the current tool turn on the same physical model.
      const last = request.reason === "retry" ? request.failed
        : request.reason === "continuation" ? request.previous : undefined;
      if (last?.model.provider === provider && [astra, sol].includes(last.model.id)) {
        return { model: last.model, thinkingLevel: last.thinkingLevel ?? request.thinkingLevel };
      }

      const id = request.thinkingLevel === "medium" ? sol : astra;
      const model = ctx.modelRegistry.find(provider, id);
      if (!model) throw new Error(`Fusion needs ${provider}/${id}. Choose another model in Pi.`);
      return { model, thinkingLevel: request.thinkingLevel };
    },
  });
}
