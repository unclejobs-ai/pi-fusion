# Fusion for Pi

[![npm version](https://img.shields.io/npm/v/@unclejobs/pi-fusion?style=flat-square)](https://www.npmjs.com/package/@unclejobs/pi-fusion)
[![Pi Package Gallery](https://img.shields.io/badge/pi.dev-packages-58a6ff?style=flat-square)](https://pi.dev/packages/@unclejobs/pi-fusion)
[![License: MIT](https://img.shields.io/badge/license-MIT-8b949e?style=flat-square)](LICENSE)

Press **Shift+Tab** to switch between two Codex models while keeping your usual [Pi](https://pi.dev/) model list.

| Thinking level | Model for the next prompt |
| --- | --- |
| **High** | GPT-6.3 Astra (`openai-codex/gpt-6.3-astra`) |
| **Medium** | GPT-6.2 Sol (`openai-codex/gpt-6.2-sol`) |

Use Fusion if you often go back and forth between these two models inside a larger model list. If you already cycle through just these two with their levels saved, **Ctrl+P** is equally short.

## Install once

Requires Pi 1.10.0+ with [virtual model support](https://github.com/earendil-works/pi/blob/v1.10.0/packages/coding-agent/docs/virtual-models.md) and access to both models through `openai-codex`.

```sh
# Fastest (recommended — npm & Pi package gallery)
pi install npm:@unclejobs/pi-fusion

# Or directly from GitHub
pi install git:github.com/unclejobs-ai/pi-fusion
```

## 60-second setup

1. Start Pi normally and press **Ctrl+L**. (If the picker says **scoped**, press **Tab** to show all models.)
2. Search for **Fusion** (`ss/fusion`) and press **Enter** (or **Ctrl+S** to save Fusion as your default for future sessions).
3. Press **Shift+Tab** anytime to switch the next prompt between **High** (Astra) and **Medium** (Sol). Check the footer after a reply to confirm which model answered.
4. Press **Ctrl+L** anytime to leave Fusion and pick any other model in your list.

To uninstall, restore your preferred default first if you saved Fusion, then run:

```sh
pi remove npm:@unclejobs/pi-fusion
# or: pi remove git:github.com/unclejobs-ai/pi-fusion
```

**Installing from a ZIP?** Unpack it into a folder you plan to keep and run `pi install .` inside the folder containing `package.json`. Use `pi remove .` from that same folder to uninstall.

## Before and after

Six switches between Astra and Sol, starting on Astra High. Each block is one action. Entering a search term counts as one action.

```text
Open picker, search, confirm   ██████████████████  18
Ctrl+P  · two positions apart  ████████████        12
Ctrl+P  · just the pair        ██████               6
Fusion  · Shift+Tab            ██████               6
```

The four-model test put Astra and Sol two positions apart. The chart excludes setup. Choosing Fusion from a scoped picker took four more actions, so that first session took **10 actions** for the same six switches.

### Did it answer faster?

We ran four short coding tasks three times per method, with the same model and thinking level for each task. Times below measure requests only.

| Selection | Correct | Total time | Median per reply | Total tokens | Cache reads |
| --- | ---: | ---: | ---: | ---: | ---: |
| Direct selection | 12/12 | 38.64 s | 2.62 s | 8,755 | 0 |
| Pi cycle, two models | 12/12 | 34.77 s | 2.87 s | 9,597 | 0 |
| Fusion | 12/12 | 35.16 s | 3.22 s | 8,516 | 0 |

The two-model cycle had the shortest total time. Fusion saved selection steps in the larger list. Pi sent different amounts of context even on the first prompt. This small sample does not establish a speed, quality or cost advantage. [Method and prompts](benchmark/README.md) · [All 36 requests](benchmark/requests.csv)

## How it works

[The extension](index.ts) (25 lines, zero dependencies) registers one entry in Pi's model picker. Each new prompt goes to one model. Tool follow-ups and Pi retries stay on the model that started the request. A missing model produces an explicit error. Fusion adds no commands, tools, classifier, background requests or fallback loop.

### FAQ & caveats

- **Prompt cache reuse:** Switching models mid-conversation can drop prompt-cache reuse. Keep tightly coupled turns on one level when cache hits matter. Before the first reply, Pi may show unknown or zero context limits.
- **Custom model pairs?** `0.1.x` intentionally hardcodes `openai-codex/gpt-6.3-astra` and `openai-codex/gpt-6.2-sol` to keep zero config. Want custom pairs in `0.2.0`? [Open an issue](https://github.com/unclejobs-ai/pi-fusion/issues).
- **Name disambiguation:** Published as `@unclejobs/pi-fusion` ([Pi gallery](https://pi.dev/packages/@unclejobs/pi-fusion)). The [leblancfg](https://github.com/leblancfg/pi-fusion) and [synthetic-recon](https://github.com/synthetic-recon/pi-fusion) projects with similar names query multiple models per prompt.

## Development

Run `npm test` with Node.js 24. Tests run offline with zero dependencies. [MIT license](LICENSE).
