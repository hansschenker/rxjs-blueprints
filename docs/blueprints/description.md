---
aside: false
---

<p class="blueprint-eyebrow">Phase 1</p>

# Description

<p class="blueprint-intro">Compose a dataflow before establishing a connection.</p>

<BlueprintImage file="01-description.svg" alt="Description" />

An Observable describes a dataflow. The dashed links represent the composition of the description, not running subscriptions.

```ts
import { interval, filter, map, scan } from 'rxjs'

const flow$ = interval(1000).pipe(
  filter(n => n % 2 === 0),
  map(n => n * 10),
  scan((sum, n) => sum + n, 0)
)
```

No subscription-owned execution has started. An externally driven or hot source can already be producing independently; the description itself does not subscribe to it.

## Read the blueprint

- Enter: describe the source.
- Pipeline: compose the operators and their behavior.
- Exit: no sink is connected yet.

**Description is not execution.**

[Back to the gallery](../index.md)
