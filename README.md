# RxJS Blueprints

**Understand the machine before learning the operators.**

A visual teaching language for the RxJS Machinery, developed for *RxJS – Do not fear the Algebra*.

Created by Hans Schenker with the help of **ChatGPT (OpenAI GPT-6.2)**, AI co-author and main contributor to the blueprint diagrams and explanations. See [CONTRIBUTORS.md](CONTRIBUTORS.md).

## RxJS Visual Grammar

The grammar now has its own [dedicated repository](https://github.com/hansschenker/rxjs-visual-grammar) and [navigable website](https://netxpert.ch/rxjs-visual-grammar/). This original explanation remains preserved here; the Blueprints collection supplies worked expressions of the grammar.

**RxJS Blueprints is the vocabulary and grammar of a visual language for understanding reactive dataflows.**

The blueprints are not merely illustrations of individual operators. They use reusable visual symbols, composition rules and well-defined meanings to describe the RxJS Machinery. Every arrow, label and enclosing box has a semantic purpose.

### 1. Visual vocabulary — the building blocks

The elementary signal-flow structures form the vocabulary of our visual language.

| Symbolic structure | Role | Topology | Meaning |
| --- | --- | --- | --- |
| `[0] →` | Source | 0:1 | Originate the flow |
| `→ [f] →` | Transformer | 1:1 | Modify the flow |
| `N inputs → [C] →` | Combinator | N:1 | Combine flows |
| `→ [D] → N outputs` | Distributor | 1:N | Distribute the flow |
| `→ […]` | Sink | 1:0 | Consume the flow |

These are elementary connection topologies, not counts of emitted values. The Source has no incoming Observable connection in the depicted topology; the Sink has no outgoing Observable connection. Transformers, Combinators and Distributors are Flow Modulators.

### 2. Visual syntax — the composition rules

The grammar determines how the building blocks can be connected into valid, type-compatible dataflow descriptions.

```text
             ┌────────── Pipeline: pipe(...) ──────────┐
[Source] ────┤ [filter] ────── [map] ────── [scan]      ├──── [Sink]
             └─────────────────────────────────────────┘
   Enter                      Pipeline                       Exit
```

The enclosing box expresses operator composition through `pipe(...)`; it is not an additional runtime operator. A connection must respect the roles and types of its endpoints. Branches and convergences express the topology of the dataflow.

This structural expression describes the intended flow. Subscription establishes the runtime connections.

### 3. Visual semantics — the meaning of the symbols

| Visual symbol | Meaning |
| --- | --- |
| `← s` | Establish a connection — subscribe |
| `← us` | Close an owned connection — unsubscribe |
| `n →` | Propagate a value — next |
| `e →` | Signal unsuccessful termination — error |
| `c →` | Signal successful termination — complete |
| Enclosing Pipeline box | Operator composition |
| Converging connections | Combination |
| Diverging shared connections | Distribution |
| Repeated private pipelines | Independent executions |

**Connection control operates upstream. Signals propagate downstream.**

The arrows show the communication protocol and subscription ownership, not a guarantee that every signal is forwarded unchanged. Explicit unsubscription initiates teardown; it does not emit a downstream completion signal. Sharing introduces an ownership boundary.

### 4. Visual expressions — the Blueprints

Each blueprint is a visual expression constructed using the same grammar.

| Blueprint | Expresses |
| --- | --- |
| [Source–Sink Duality](blueprints/00-source-sink-duality.svg) | Communication protocol |
| [Description](blueprints/01-description.svg) | Composition before subscription |
| [Private Execution (Unicast)](blueprints/02-private-execution.svg) | Independent executions |
| [Shared Execution (Multicast)](blueprints/03-shared-execution.svg) | One shared upstream execution |
| [Private Cancellation](blueprints/04-private-stop-execution.svg) | Teardown of an owned execution |
| [Shared Cancellation](blueprints/05-shared-stop-execution.svg) | Connection ownership at a sharing boundary |

### 5. The relationship to RxJS Algebra

The visual grammar complements the algebraic approach of [RxJS – Do not fear the Algebra](https://github.com/hansschenker/rxjs-do-not-fear-the-algebra).

| Algebra | Visual Grammar |
| --- | --- |
| Building blocks | Symbols |
| Operations | Flow Modulators |
| Composition rules | Connection rules |
| Expressions | Blueprints |
| Evaluation | Execution after connection |
| Semantics | Observable behavior |

We have two complementary representations of the same machinery:

- **RxJS Algebra** — the compositional and mathematical representation.
- **RxJS Visual Grammar** — the graphical and intuitive representation.

The visual grammar establishes the structural and communication foundation. Scheduling, time, higher-order concurrency and additional lifecycle policies are natural extensions; the current symbols are not yet a complete formal semantics of RxJS.

### Design principles

- **Visual simplicity** — show only what contributes to understanding.
- **Semantic precision** — every symbol and arrow has a defined meaning.
- **Consistent visual vocabulary** — reuse the same symbols and layout across blueprints.

Understand the machinery before learning the operators.

## Website

[RxJS Blueprints on netxpert.ch](https://netxpert.ch/rxjs-blueprints/)

The VitePress site presents the complete gallery and a guided teaching sequence. It uses the existing canonical SVG files without duplicating them in source control.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production output is `docs/.vitepress/dist`, built with base `/rxjs-blueprints/`. The user-site workflow in [hansschenker.github.io](https://github.com/hansschenker/hansschenker.github.io) includes that output at the corresponding portfolio subpath. Rebuild or dispatch that workflow after updating blueprints.

## Source–Sink Duality

![Source–Sink Duality](blueprints/00-source-sink-duality.svg)

A Source originates the dataflow. A Pipeline composes Flow Modulators using `pipe(...)`. A Sink consumes the dataflow. Operators act as consumers upstream and producers downstream.

- **s** — subscribe: establish a connection, upstream.
- **us** — unsubscribe: close an owned connection, upstream.
- **n/e/c** — next, error, complete: value and terminal signals, downstream.
- **Enter — Pipeline — Exit**: the structural teaching vocabulary.

The arrows describe communication and connection ownership, not value cardinality or an assertion that every operator forwards every signal unchanged. The pipeline box represents composition, not another runtime operator.

## The five teaching blueprints

### 1. Description

![Description](blueprints/01-description.svg)

Compose an Observable description without establishing a subscription. The illustrated cold pipeline starts its subscription-owned execution on connection. Hot or externally driven sources may already be producing.

### 2. Private Execution (Unicast)

![Private Execution](blueprints/02-private-execution.svg)

One cold Observable description, two subscriptions, two independent executions. Each subscription owns its upstream execution and operator state. Source A and Source B are separate execution instances of the same source description.

### 3. Shared Execution (Multicast)

![Shared Execution](blueprints/03-shared-execution.svg)

One shared upstream execution, two overlapping downstream connections. With default `share()`, the first subscriber connects to the upstream pipeline and the second joins the ongoing execution. The operator state upstream of the sharing boundary is shared; downstream operators may still have private state.

### 4. Stop Execution (Unicast)

![Private cancellation](blueprints/04-private-stop-execution.svg)

Explicit unsubscription propagates along owned connections and initiates teardown. It does not deliver a `complete()` signal downstream. Normal completion and error also close subscriptions and trigger teardown.

### 5. Stop Execution (Multicast)

![Shared cancellation](blueprints/05-shared-stop-execution.svg)

Sink A disconnects from `share()` while Sink B remains connected. With default reference-counted `share()`, the source remains subscribed until the final subscriber leaves (unless the source terminates first). Configured sharing/reset policies can differ.

## Execution and Distribution

| Characteristic | Private | Shared |
| --- | --- | --- |
| Observable description | One | One |
| Concurrent subscriptions | N | N |
| Upstream executions while connected | N | 1 |
| Upstream state | Private | Shared |
| Distribution | Unicast | Multicast |
| Cancellation | Closes owned execution | Closes individual connection; upstream follows sharing policy |

Cold/hot describes production; unicast/multicast describes distribution. They are not synonyms.

## Structural vocabulary

| Topology | Role | Behavior |
| --- | --- | --- |
| 0:1 | Source | Originate |
| 1:1 | Transformer | Modify |
| N:1 | Combinator | Combine |
| 1:N | Distributor | Distribute |
| 1:0 | Sink | Consume |

These are elementary signal-flow topologies, not universal operator arities. The Scheduler is orthogonal: it controls when scheduled work executes.

## Design principles

Thin arrows, restrained purple and pink accents, labeled ports, clear operator composition, and a consistent Source–Pipeline–Sink layout. Keep description, subscription, execution, sharing and teardown distinct.

The original Private Execution and Shared Execution SVGs are preserved. The overview, description and cancellation images are consistent vector editions of the teaching designs. SVG is the canonical format. Optional PNG exports can be rendered locally using `python -m pip install cairosvg` and `python scripts/export-png.py`.

The domain can change. The RxJS machine stays the same.

---

*Created with the help of **ChatGPT (OpenAI GPT-6.2)**.*
