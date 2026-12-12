# What changes when you switch with Fusion?

[Back to the package](../README.md) · [Request data](requests.csv)

We tested the keyboard separately from the model responses. The keyboard test counts what you have to do. The response test measures what happens after you submit a prompt.

## Keyboard test

We sent the default [Pi key bindings](https://docs.pi.dev/latest/keybindings) to a real Pi 1.10.0 terminal in a clean profile. A local test provider supplied a four-entry model catalog without sending prompts. We checked the selected model and thinking level after each switch. For the direct picker we saved the intended level for each model in advance.

Start on Astra High. Switch to Sol Medium and back three times. Count a shortcut, a typed query or a confirmation as one action each. We counted neither individual letters nor time spent reading the list.

| Setup | Action for one switch | Six switches |
| --- | --- | ---: |
| Direct picker | Ctrl+L, type `sol` or `astra`, Enter | 18 |
| Cycle in the order Astra → X → Sol → Y | Ctrl+P twice | 12 |
| Cycle in the order Astra → Sol | Ctrl+P once | 6 |
| Select Fusion and keep all four models in the list | Shift+Tab once | 6 |

X and Y were stand-ins for two other models. Moving Astra and Sol closer together changes the comparison. In a two-entry cycle, Pi already does the job in one shortcut.

The table starts after installation and selection. From the scoped list, Ctrl+L → Tab → type `fusion` → Enter added four actions. Across six switches that gives 10 actions with Fusion and 12 in the four-entry cycle. Saving Fusion with Ctrl+S instead of Enter started the next session in Fusion, and Pi added Fusion to the saved list. A regular Enter left the list and default unchanged.

## Live response test

On 13 December 2026 we ran Pi 1.10.0 on macOS with the Codex subscription provider. Each round started three fresh conversations. Each conversation used the same four prompts below in order. All three methods alternated between `openai-codex/gpt-6.3-astra` at high and `openai-codex/gpt-6.2-sol` at medium.

| Method in the data | How the next model was selected |
| --- | --- |
| `manual` | Set the physical model and its thinking level directly. |
| `cycle` | Use Pi's native model cycle with exactly the two model and level pairs above. |
| `fusion` | Keep `ss/fusion` selected and cycle the thinking level. |

We used Pi's [RPC interface](https://docs.pi.dev/latest/rpc) to run the same selection operations for every round. We sent requests one at a time. Within each task the first method rotated so every method ran first, second and third once across the three rounds. Round 1 started with direct selection, round 2 with the native cycle, round 3 with Fusion. Advance the order by one position after each prompt.

The clock ran from submitting a prompt until Pi reported completion. It excludes startup, selection and typing. The reported median uses the 12 individual request durations per method. We checked the selected pair before each request and the model and level recorded on every reply. We trimmed surrounding whitespace and required an exact answer. Every request produced one reply, with no tool calls or retries.

To repeat the test, turn off tools and project context for all three conversations. Use `set_model` and `set_thinking_level` for direct selection, `cycle_model` for the pair and `cycle_thinking_level` for Fusion. Use `get_state` before each request, then check the assistant message in `message_end`. The `usage` field contains the token counts. Repeating all three rounds sends 36 requests through your account.

An earlier pilot passed a fixed high level at startup. During a native cycle the selector showed medium while a response recorded high. We excluded the entire pilot before collecting the three matched rounds. For those rounds we set the first level inside each session.

| Method | Round 1 | Round 2 | Round 3 | Input tokens | Output tokens |
| --- | ---: | ---: | ---: | ---: | ---: |
| Direct | 14.004 s | 14.647 s | 9.990 s | 8,570 | 185 |
| Two-model cycle | 11.299 s | 12.489 s | 10.980 s | 9,429 | 168 |
| Fusion | 13.990 s | 10.382 s | 10.783 s | 8,352 | 164 |

Each row in [requests.csv](requests.csv) is one completed request. `position` is the order within a task. The provider reported 582 input tokens for the first prompt with both direct selection and cycling, and 565 with Fusion, in all three rounds. The question was identical. Pi includes information about the selected model in its context. The observed differences do not establish a fixed token saving.

These short tasks probe routing and basic correctness on one host. Network delays and provider load affect timings. No price or broad quality estimate follows from this sample.

## Separate cache check

All 36 short requests reported zero cache reads and writes. To check reuse with a longer input, we also ran three lookups in a 680-row table at a fixed level, waiting 5.5 seconds between turns. These 12 additional requests are separate from the timing comparison. Each cell below shows the provider's cache-read token count.

| Selection | First lookup | Second | Third |
| --- | ---: | ---: | ---: |
| Direct Astra High | 0 | 7,808 | 7,808 |
| Fusion High | 0 | 7,808 | 7,808 |
| Direct Sol Medium | 0 | 7,808 | 0 |
| Fusion Medium | 0 | 7,808 | 0 |

Sol missed on the third turn in both runs. Reuse can vary even when the model stays the same.

## Prompts and answers

### 1. Range boundaries

Astra High · Expected `B` · Row label `ranges`

```text
Review this JavaScript for nonempty half-open ranges [start,end): const overlaps = (a,b) => a[0] <= b[1] && b[0] < a[1]. Which test exposes the bug? A: [1,4) and [4,6). B: [3,6) and [1,3). C: [1,2) and [3,4). D: [1,4) and [2,3). Reply with just the letter.
```

### 2. Build failures

Sol Medium · Expected `api,sync` · Row label `build`

```text
Read this build log in order: ui FAIL, api FAIL, docs OK, auth FAIL, ui OK, sync FAIL, auth OK. Only the last result per package counts. Return the packages still failing in alphabetical order as comma-separated names without spaces or commentary.
```

### 3. Cache eviction

Astra High · Expected `C,A,E` · Row label `cache`

```text
Trace an initially empty LRU cache with capacity 3. GET promotes a hit, a miss changes nothing. PUT adds or promotes, evicting the least recent key if needed. Run PUT A, PUT B, PUT C, GET A, PUT D, GET C, PUT A, GET B, PUT E. Return just the remaining keys from least to most recent as comma-separated uppercase letters without spaces.
```

### 4. Dependency upgrades

Sol Medium · Expected `alpha,delta` · Row label `release`

```text
Prepare the list of breaking dependency upgrades. Include only direct dependencies whose first version number increased. Changes: alpha direct 1.9.0 to 2.0.1; beta transitive 2.9.0 to 3.0.0; gamma direct 2.1.4 to 2.2.0; delta direct 3.4.5 to 4.0.0; echo direct 1.4.0 to 1.4.1. Return just the matching names in alphabetical order separated by commas and no spaces.
```
