---
aside: false
---

<p class="blueprint-eyebrow">Phase 2 · Private</p>

# Private Execution (Unicast)

<p class="blueprint-intro">One cold description, two subscriptions, two independent executions.</p>

<BlueprintImage file="02-private-execution.svg" alt="Private Execution (Unicast)" />

Two sinks subscribe to the same cold Observable description. Each subscription establishes its own upstream connections and owns its own source execution and operator state. Source A and Source B represent execution instances of the same source description.

```ts
const a = flow$.subscribe(value => renderA(value))
const b = flow$.subscribe(value => renderB(value))
```

Here `flow$` is the cold pipeline from [Description](./description.md); `renderA` and `renderB` are application-specific sink functions.

## Read the blueprint

- The `s` arrows show each sink establishing its own connection.
- The `n/e/c` arrows show the corresponding downstream signals.
- Each `scan` remembers its own accumulator.

**One description does not imply one execution.**

[Back to the gallery](../index.md)
