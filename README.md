# Fusion for Pi

Press **Shift+Tab** to switch between two Codex models while keeping your usual [Pi](https://pi.dev/) model list.

| Thinking level | Model for the next prompt |
| --- | --- |
| **High** | GPT-6.3 Astra |
| **Medium** | GPT-6.2 Sol |

Use Fusion if you often go back and forth between these two models in a larger list. If you already cycle through just these two with their levels saved, **Ctrl+P** is equally short.

## Install once

You need Pi with [virtual model support](https://github.com/earendil-works/pi/blob/v1.10.0/packages/coding-agent/docs/virtual-models.md) and access to both models through `openai-codex`. Tested on Pi 1.10.0.

```sh
pi install git:github.com/unclejobs-ai/pi-fusion
```

Start Pi normally. Press **Ctrl+L**. If the picker says **scoped**, press **Tab** to see all models. Search for **Fusion** (`ss/fusion`) and press **Enter**.

- **Shift+Tab** changes the model for your next prompt. Check the footer after a reply to see which model answered.
- **Ctrl+L** lets you leave Fusion by choosing another model.
- To start future sessions in Fusion, press **Ctrl+S** on Fusion in the picker instead of Enter. This changes Pi's default and can add Fusion to a saved model list.

To uninstall, restore your preferred default first if you saved Fusion. Then run `pi remove git:github.com/unclejobs-ai/pi-fusion`.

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

[The extension](index.ts) registers one entry in Pi's model picker. Each new prompt goes to one model. Tool follow-ups and Pi retries stay on the model that started the request. A missing model produces an error. Fusion adds no commands, tools, classifier, background requests or fallback loop.

Switching models can lose prompt cache reuse. Keep related work on one level when reuse matters. Before the first reply, Pi may show unknown or zero context limits.

The package name is `@unclejobs/pi-fusion`. The [leblancfg](https://github.com/leblancfg/pi-fusion) and [synthetic-recon](https://github.com/synthetic-recon/pi-fusion) projects with similar names ask several models for answers.

## Development

Run `npm test` with Node.js 24. The tests run offline without installing dependencies. [MIT license](LICENSE).
