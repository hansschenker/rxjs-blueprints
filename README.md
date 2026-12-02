# RxJS Blueprints

**Understand the machine before learning the operators.**

A visual teaching language for the RxJS Machinery, developed for *RxJS – Do not fear the Algebra*.

Created by Hans Schenker with the help of **ChatGPT (OpenAI GPT-6.2)**, AI co-author and main contributor to the blueprint diagrams and explanations. See [CONTRIBUTORS.md](CONTRIBUTORS.md).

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
