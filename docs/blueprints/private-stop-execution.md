---
aside: false
---

<p class="blueprint-eyebrow">Phase 3 · Private</p>

# Stop Execution (Unicast)

<p class="blueprint-intro">Explicit unsubscription closes the owned upstream execution.</p>

<BlueprintImage file="04-private-stop-execution.svg" alt="Stop Execution (Unicast)" />

In a simple private execution, the sink can close its subscription. Teardown propagates along the connections it owns.

```ts
a.unsubscribe()
```

This stops delivery to A and initiates teardown of its cold pipeline. Independent execution B is unaffected. A source must implement appropriate teardown to cancel its underlying work; not all external activity is cancellable.

## Read the blueprint

Only upstream `us` arrows are present. Unsubscription is not a downstream `complete()` signal. Normal completion and error also close subscriptions and initiate teardown.

**Cancellation is connection control, not a terminal notification.**

[Back to the gallery](../index.md)
