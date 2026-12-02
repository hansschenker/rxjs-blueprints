# Vocabulary

## Enter — Pipeline — Exit

The Source originates a flow, the Pipeline modifies it and the Sink consumes it. The Scheduler influences when scheduled work is executed, independently of these elementary connection topologies.

| Topology | Role | Verb |
| --- | --- | --- |
| 0:1 | Source | Originate |
| 1:1 | Transformer | Modify |
| N:1 | Combinator | Combine |
| 1:N | Distributor | Distribute |
| 1:0 | Sink | Consume |

These are elementary signal-flow topologies, not universal operator arities or emitted-value counts.

## The communication protocol

| Symbol | Direction | Action |
| --- | --- | --- |
| s | Upstream | subscribe |
| us | Upstream | unsubscribe |
| n | Downstream | next |
| e | Downstream | error |
| c | Downstream | complete |

The upstream arrows describe subscription and teardown ownership, not necessarily a synchronous call traversing every operator. Terminal signals close subscriptions; explicit cancellation does not send completion downstream.

## Five concepts

| Concept | Meaning |
| --- | --- |
| Description | The Observable expression describing a computation |
| Connection | The subscription relationship and its lifecycle |
| Execution | An actual running instance of the computation |
| Distribution | Individual or shared delivery |
| Consumption | The sink's handling of incoming signals |

Cold/hot describes production; unicast/multicast describes distribution. They are separate dimensions.

## Private and shared execution

| Characteristic | Private | Shared |
| --- | --- | --- |
| Description | One | One |
| Concurrent subscriptions | N | N |
| Upstream executions | N | 1 |
| Upstream state | Private | Shared |
| Cancellation | Closes the owned execution | Closes the individual connection; upstream follows sharing policy |

Assumptions: a cold source, default `share()`, and overlapping active subscriptions. More complex sharing policies, external sources and higher-order operators require additional connection models.

[Return to the gallery](./index.md)
