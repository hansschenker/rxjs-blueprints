---
aside: false
---

<p class="blueprint-eyebrow">Foundation</p>

# Source–Sink Duality

<p class="blueprint-intro">The structure, composition and bidirectional communication protocol of a basic RxJS pipeline.</p>

<BlueprintImage file="00-source-sink-duality.svg" alt="Source–Sink Duality" />

The Source originates the flow; the Sink consumes it. The operators in between are both consumers of upstream signals and producers of downstream signals. The enclosing `pipe(...)` box represents composition, not an additional runtime operator.

## Read the blueprint

| Symbol | Direction | Meaning |
| --- | --- | --- |
| `s` | Upstream | Subscribe: establish a connection |
| `us` | Upstream | Unsubscribe: close an owned connection |
| `n` | Downstream | Next: deliver a value |
| `e` | Downstream | Error: terminate unsuccessfully |
| `c` | Downstream | Complete: terminate successfully |

The arrows describe communication, not value cardinality. Operators may transform, suppress or introduce signals. The Source–Pipeline–Sink model describes a simple non-sharing chain; sharing and higher-order streams introduce additional connections.

**Connection control goes upstream. Signals flow downstream.**

[Back to the gallery](../index.md)
