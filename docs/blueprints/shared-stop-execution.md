---
aside: false
---

<p class="blueprint-eyebrow">Phase 3 · Shared</p>

# Stop Execution (Multicast)

<p class="blueprint-intro">One sink disconnects; the other continues receiving values.</p>

<BlueprintImage file="05-shared-stop-execution.svg" alt="Stop Execution (Multicast)" />

With default reference-counted `share()` and two active downstream subscribers, A can disconnect without stopping the shared upstream execution.

```ts
a.unsubscribe() // B remains connected
b.unsubscribe() // final connection closes the shared execution
```

The first cancellation stops at the sharing boundary while B remains connected. The last cancellation tears down the upstream subscription, provided the source has not already terminated. Configured reset and reference-count policies can change this behavior.

## Read the blueprint

- `us` travels from Sink A to the sharing boundary.
- `n` continues through the upstream pipeline and to Sink B.
- No downstream completion is sent to Sink A merely because A unsubscribed.

**Stopping a connection is not necessarily stopping the execution.**

[Back to the gallery](../index.md)
