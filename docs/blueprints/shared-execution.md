---
aside: false
---

<p class="blueprint-eyebrow">Phase 2 · Shared</p>

# Shared Execution (Multicast)

<p class="blueprint-intro">Two connected sinks receive from one shared upstream execution.</p>

<BlueprintImage file="03-shared-execution.svg" alt="Shared Execution (Multicast)" />

The sharing boundary changes the connection topology. With default `share()` and overlapping subscriptions to a cold source, the first subscriber establishes the upstream execution and the second joins it.

```ts
import { share } from 'rxjs'

const shared$ = flow$.pipe(share())
const a = shared$.subscribe(value => renderA(value))
const b = shared$.subscribe(value => renderB(value))
```

Here `flow$` is the cold pipeline from [Description](./description.md). Operators upstream of `share()` have one shared execution; downstream operators added to individual subscriptions can still have private state. A plain `share()` does not replay old values to late subscribers.

## Read the blueprint

- Each sink has its own downstream connection.
- The sharing boundary maintains one upstream subscription.
- The upstream `s` arrows represent the shared connection established by the first subscriber, not a new connection for each sink.

**Sharing changes distribution and execution ownership.**

[Back to the gallery](../index.md)
