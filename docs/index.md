---
sidebar: false
aside: false
---

# RxJS Blueprints

<p class="blueprint-intro">Understand the machine before learning the operators.</p>

A visual teaching language for the RxJS Machinery. Follow the lifecycle from the Observable description to private or shared execution and cancellation.

Created by Hans Schenker with the help of [ChatGPT (OpenAI GPT-6.2)](./contributors.md). Part of *RxJS – Do not fear the Algebra*.

[Start the teaching sequence](./blueprints/source-sink-duality.md) · [Structural vocabulary](./vocabulary.md)

## Foundation — Source–Sink Duality

The structure, composition and bidirectional communication protocol of a basic RxJS pipeline.

<BlueprintImage file="00-source-sink-duality.svg" alt="Source–Sink Duality" />

[Read the blueprint →](./blueprints/source-sink-duality.md)

## 01 — Description

Compose a dataflow before establishing a connection.

<BlueprintImage file="01-description.svg" alt="Description" />

[Read the blueprint →](./blueprints/description.md)

## 02 — Private Execution (Unicast)

One cold description, two subscriptions, two independent executions.

<BlueprintImage file="02-private-execution.svg" alt="Private Execution (Unicast)" />

[Read the blueprint →](./blueprints/private-execution.md)

## 03 — Shared Execution (Multicast)

Two connected sinks receive from one shared upstream execution.

<BlueprintImage file="03-shared-execution.svg" alt="Shared Execution (Multicast)" />

[Read the blueprint →](./blueprints/shared-execution.md)

## 04 — Stop Execution (Unicast)

Explicit unsubscription closes the owned upstream execution.

<BlueprintImage file="04-private-stop-execution.svg" alt="Stop Execution (Unicast)" />

[Read the blueprint →](./blueprints/private-stop-execution.md)

## 05 — Stop Execution (Multicast)

One sink disconnects; the other continues receiving values.

<BlueprintImage file="05-shared-stop-execution.svg" alt="Stop Execution (Multicast)" />

[Read the blueprint →](./blueprints/shared-stop-execution.md)

---

The domain can change. The RxJS machine stays the same.
