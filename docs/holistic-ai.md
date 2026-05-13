# Holistic AI + MEC

## Product Requirements Document

Status: Draft 0.1  
Source of truth: Whitepaper draft provided in-thread on March 12, 2026  
Document purpose: Convert the whitepaper thesis into an end-to-end product definition with explicit scope, system boundaries, requirements, workflows, release phases, and acceptance criteria.

## 1. Product Statement

Build a decentralized AI control plane that:

- routes workloads across heterogeneous compute supply from phones, PCs, hubs, and external GPU sources
- captures Miner Extractable Compute (MEC) through cheapest-reliable routing under privacy, latency, and reliability constraints
- preserves local data control and bindable private state through a ghost-state privacy architecture
- bootstraps monetization and demand through a Bittensor sidecar rather than a fresh base protocol
- uses Hyperimpact markets for decision support, treasury hedging, and policy intelligence without turning markets into the task scheduler
- treats model capability as one layer inside a governed system that also includes memory, evaluation, orchestration, runtime policy, incentives, and security boundaries

## 2. Problem Statement

Current AI systems fail in predictable ways:

- they over-index on model quality and under-specify the control plane around the model
- they rely on expensive or centralized compute even when lower-cost distributed supply exists
- they leak strategic or user-sensitive data into systems that require public auditability
- they lack durable memory and evaluator loops, so local competence fails to become global reliability
- they treat market intelligence, runtime routing, and governance as separate concerns even though they shape the same outcomes

The product must solve a single operational problem:

How can a decentralized AI network use heterogeneous global compute while preserving local data control, private structured state, and strategic decision quality across runtime, market, and governance layers?

## 3. Thesis

The practical goal is not to make a system sound conscious. The practical goal is to make a system coherent across the full stack. Data, training, inference, applications, evaluation, memory, orchestration, privacy boundaries, and governance determine whether the system behaves like organized adaptive infrastructure or persuasive theater.

This product is built around that claim. The control plane matters as much as the model. Long-horizon failure comes from seams: wrong context, wrong tool route, wrong retry logic, wrong stopping rule, wrong evaluator, wrong memory policy, or no durable learning across runs.

## 4. Goals

### 4.1 Primary goals

- reduce cost of eligible AI workloads through dynamic routing across heterogeneous compute sources
- preserve user and operator privacy for sensitive prompts, context packs, bids, evaluation traces, and KPI inputs
- make routing, validation, reward allocation, and policy decisions auditable without exposing raw private state
- bootstrap early economic activity through sidecar participation in an existing network such as Bittensor
- use market-derived intelligence from Hyperimpact to improve strategy, hedging, and governance
- create a coherent end-to-end loop where evaluation and memory improve routing, policy, and system reliability over time

### 4.2 Secondary goals

- widen participation through mobile and consumer-device compute
- support regional resilience through hub-level routing and fallback
- define a path from software-trusted privacy to hardware-attested execution to zk-backed verification
- support typed linguistic artifacts as first-class system objects rather than opaque blobs

## 5. Non-Goals

- proving or claiming machine consciousness
- replacing datacenter GPUs with phones for frontier dense training
- using Hyperimpact as the direct low-level task scheduler in phase 1
- shipping fully trustless privacy guarantees in phase 1
- hardcoding governance decisions from market prices in phase 1
- requiring public disclosure of private prompts, private bids, or confidential evaluation traces to achieve consensus

## 6. Product Principles

- Holism over model isolation: treat intelligence as a governed process, not a checkpoint.
- Routing over static allocation: compute value comes from allocation under constraints.
- Privacy by architecture: bind public commitments to private execution without forcing raw disclosure.
- Auditable boundaries: every trust boundary, reveal rule, and reward decision must be explicit.
- Typed state over opaque blobs: prompts, traces, instructions, preferences, and KPI evidence must preserve structure and lineage.
- Phase realism: start with software-enforced trust, then harden.
- Decision separation: market intelligence informs routing and governance but does not replace them.

## 7. Actors and Users

### 7.1 Edge device operator

Provides opportunistic compute from a phone or PC. Expects measurable contribution, bounded resource usage, local policy control, and payment.

### 7.2 Hub operator

Runs the MEC engine, validates work, aggregates artifacts, submits reward roots, and manages fallback routing. Expects margins from routing quality and reliable demand.

### 7.3 Application integrator

Sends tasks into the network with latency, privacy, and quality constraints. Expects cost savings, predictable behavior, and auditability.

### 7.4 Subnet or base-network participant

Supplies demand and economic rewards through a sidecar relationship to an existing protocol such as Bittensor.

### 7.5 Governance and research operator

Maintains evaluation policies, memory policies, release rules, and runtime boundaries. Expects the system to preserve lessons across runs and make policy legible.

### 7.6 Treasury or risk operator

Uses Hyperimpact to hedge exposures, price alternate futures, and inform treasury or policy decisions.

### 7.7 Auditor or verifier

Needs to inspect commitments, reward roots, reveal events, and system logs without unnecessary exposure of private state.

## 8. System Scope

The product consists of seven linked subsystems:

- device layer
- MEC hub layer
- holistic oracle layer
- Bittensor sidecar layer
- ghost-state privacy layer
- Hyperimpact layer
- governance, evaluation, and memory layer

These subsystems are independent enough to ship in phases, but they must share a common object model and trust model.

## 9. System Overview

### 9.1 Device layer

Phones and consumer PCs perform:

- lightweight inference
- adapter or small-job training
- data-local preprocessing
- preference capture
- bounded evaluation
- availability and performance reporting

Phones and PCs do not perform:

- frontier dense training
- global consensus
- final reward adjudication

### 9.2 MEC hub layer

Hubs are the operational control plane. They perform:

- task decomposition
- capability matching
- cost and reliability scoring
- privacy-aware route selection
- result validation
- artifact aggregation
- fallback handling
- reward-root publication
- submission to the sidecar or base network

MEC surplus is defined as:

`MEC surplus = task reward - compute cost - validation cost - failure overhead`

All terms must be adjusted for reliability, latency risk, privacy requirements, and expected retry cost.

### 9.3 Holistic oracle layer

The oracle normalizes price, capacity, reliability, and policy-relevant metadata across:

- hub-connected phones and PCs
- regional hub inventory
- approved off-chain GPU spot sources
- on-chain compute marketplaces
- later, cross-chain compute liquidity

The oracle produces decision inputs. It does not replace hub judgment.

### 9.4 Bittensor sidecar layer

The sidecar enables early monetization and demand by:

- ingesting training and inference opportunities from the subnet environment
- passing jobs to MEC hubs
- collecting outputs and proof artifacts
- publishing results back to the base network
- receiving rewards and enabling split distribution to hubs and edge devices

### 9.5 Ghost-state privacy layer

Ghost state is the binding layer between public consensus and private execution. It keeps sensitive state private while anchoring:

- commitments
- roots
- typed lineage
- reveal rules
- resolution proofs

Private state includes:

- prompts and context packs
- private compute bids
- confidential evaluation traces
- private KPI inputs before reveal
- sealed governance artifacts

### 9.6 Hyperimpact layer

Hyperimpact is a decision and hedge layer. It prices alternate futures for:

- protocol changes
- operating risks
- performance thresholds
- cost shocks
- adoption scenarios
- treasury exposures

It does not directly schedule compute and does not replace the oracle.

### 9.7 Governance, evaluation, and memory layer

This layer defines:

- machine-readable policy bundles
- evaluator loops
- branch advancement rules
- runtime boundaries
- memory retention and decay policy
- incident response policy
- rollout gates by phase

## 10. Key Product Objects

The following objects must exist across the system.

### 10.1 Task envelope

Represents a unit of work submitted by an application or sidecar.

Required fields:

- task identifier
- workload class
- latency target
- privacy class
- quality target
- reward budget
- model or capability requirements
- tool requirements
- context reference
- routing policy
- evaluator policy

### 10.2 Compute offer

Represents current supply from a device, hub, or external source.

Required fields:

- provider identifier
- hardware profile
- supported model classes
- price terms
- availability window
- measured reliability score
- privacy capability
- geographic or regulatory constraints

### 10.3 Route decision

Represents the hub’s chosen execution plan.

Required fields:

- route identifier
- task identifier
- selected providers
- expected cost
- expected latency
- validation policy
- fallback policy
- privacy handling mode
- confidence score

### 10.4 Artifact bundle

Represents outputs, traces, or training artifacts returned from execution.

Required fields:

- artifact identifier
- task identifier
- type
- content reference
- lineage reference
- validator signatures or scores
- commitment reference if private

### 10.5 Ghost commitment

Represents a public commitment to private state.

Required fields:

- commitment identifier
- object type
- content digest
- lineage digest
- reveal policy
- expiry or lifecycle policy
- signer or origin proof

### 10.6 Reward root

Represents the auditable summary of contribution and payout decisions.

Required fields:

- epoch identifier
- included task identifiers
- contribution scores
- payout allocations
- dispute window
- publication proof

### 10.7 Market signal

Represents Hyperimpact-derived intelligence consumed by operators.

Required fields:

- market identifier
- event definition
- probability or price state
- confidence or liquidity metadata
- freshness timestamp
- permitted consumers

### 10.8 Policy bundle

Represents the machine-readable control surface used by hubs and evaluators.

Required fields:

- bundle identifier
- routing rules
- privacy rules
- evaluation rules
- memory rules
- escalation rules
- effective window

## 11. End-to-End Product Flows

### 11.1 Flow A: Task intake to reward settlement

1. An application or sidecar submits a task envelope to a hub.
2. The hub classifies the task by workload type, privacy class, latency tier, and reward budget.
3. The hub queries the oracle and local inventory for eligible compute offers.
4. The hub selects a route based on expected MEC surplus, reliability, latency, and privacy constraints.
5. If the task includes private artifacts, the hub creates ghost commitments before dispatch.
6. The hub dispatches work to one or more devices, hubs, or external GPU sources.
7. Providers return artifacts and execution traces.
8. Validators score the work against objective and policy-based criteria.
9. The hub aggregates artifacts, computes contribution scores, and generates a reward root.
10. The sidecar publishes required outputs and proofs to the base network.
11. Rewards are received and split according to contribution rules.
12. Evaluation results and routing outcomes are written into system memory for later policy updates.

### 11.2 Flow B: Private artifact commitment and reveal

1. A task, KPI input, or governance artifact is marked as private.
2. The system creates a ghost commitment with type, lineage, and reveal policy.
3. The underlying content stays encrypted in private storage controlled by the relevant actor or trusted execution environment.
4. Public systems reference only the commitment and associated reveal conditions.
5. If a dispute, settlement event, or audit trigger occurs, the system executes the reveal policy.
6. The reveal event proves consistency between the private artifact and prior commitment without requiring unrelated disclosure.

### 11.3 Flow C: Hyperimpact-informed governance and treasury loop

1. A protocol, operational, or treasury decision is framed as one or more alternate-future markets.
2. Hyperimpact produces price signals and market-derived expectations.
3. Governance or treasury systems consume those signals as advisory inputs.
4. The policy bundle may be updated based on combined market, evaluator, and operator inputs.
5. Updated policy changes routing parameters, risk tolerances, or rollout boundaries.
6. Resulting performance feeds back into later markets and governance decisions.

### 11.4 Flow D: Research and release loop

1. New routing, evaluation, or memory policies are proposed in an isolated branch.
2. Bounded experiments run under explicit runtime boundaries.
3. Evaluators score the branch against baseline cost, latency, reliability, and safety metrics.
4. Memory captures the outcome, rationale, and artifacts.
5. Branch advancement rules determine whether the change is promoted, held, or rejected.
6. Released changes update the production policy bundle with full audit lineage.

## 12. Functional Requirements

### 12.1 Device layer requirements

- FR-D1: A device agent must register hardware capability, availability window, and supported workload classes.
- FR-D2: A device agent must enforce local resource caps for CPU, GPU, memory, battery, network, and storage.
- FR-D3: A device agent must support secure receipt of task envelopes and return typed artifact bundles.
- FR-D4: A device agent must report execution success, latency, and resource usage in a format suitable for scoring.
- FR-D5: A device agent must support privacy class labels and reject tasks that exceed its declared privacy capability.
- FR-D6: A device agent must support local cancellation, pause, and graceful degradation under resource pressure.

### 12.2 MEC hub requirements

- FR-H1: A hub must ingest task envelopes from applications and sidecars.
- FR-H2: A hub must normalize compute offers from devices, internal hub capacity, and approved external sources.
- FR-H3: A hub must rank candidate routes by expected MEC surplus, privacy fit, latency fit, and reliability.
- FR-H4: A hub must support multi-provider task decomposition when doing so improves cost or reliability.
- FR-H5: A hub must define fallback routing for provider failure, timeout, or validation failure.
- FR-H6: A hub must validate returned artifacts using objective checks and policy-defined evaluator loops.
- FR-H7: A hub must generate reward roots with contribution scores and payout splits.
- FR-H8: A hub must publish audit logs and reward-root lineage without exposing raw private task content.
- FR-H9: A hub must record route outcomes to persistent memory for later policy improvement.
- FR-H10: A hub must expose operational controls for emergency pause, provider suspension, and policy rollback.

### 12.3 Oracle requirements

- FR-O1: The oracle must ingest price, capacity, and reliability data from all approved compute sources.
- FR-O2: The oracle must normalize heterogeneous offers into a common routing schema.
- FR-O3: The oracle must mark stale, low-confidence, or unverified offers for exclusion or penalty.
- FR-O4: The oracle must provide route-decision inputs with freshness metadata.
- FR-O5: The oracle must preserve a historical record of inputs used in route decisions for auditability.

### 12.4 Bittensor sidecar requirements

- FR-B1: The sidecar must ingest compatible work opportunities from the selected base-network environment.
- FR-B2: The sidecar must map inbound work into internal task envelopes.
- FR-B3: The sidecar must accept validated artifacts and reward roots from hubs.
- FR-B4: The sidecar must publish required outputs, proofs, and metadata back to the base network.
- FR-B5: The sidecar must track reward receipts and distribute payouts according to reward-root allocations.
- FR-B6: The sidecar must isolate base-network-specific logic from core routing and privacy logic.

### 12.5 Ghost-state requirements

- FR-G1: The system must support commitments for private prompts, context packs, bids, traces, KPI inputs, and governance artifacts.
- FR-G2: Every private object referenced in a public workflow must have a typed commitment and lineage reference.
- FR-G3: The system must support reveal rules based on time, dispute state, role permissions, or settlement conditions.
- FR-G4: The system must support selective reveal so that only relevant private state is disclosed.
- FR-G5: The system must preserve ordering and type information for linguistic artifacts, not just raw content hashes.
- FR-G6: The system must bind private artifacts to reward, settlement, or governance outcomes without exposing unrelated content.
- FR-G7: Phase 1 implementations must enforce privacy through software controls and encrypted storage.
- FR-G8: Later phases must support hardware attestation and zk-backed verification without changing the higher-level object model.

### 12.6 Hyperimpact requirements

- FR-M1: The system must support publication and consumption of Hyperimpact market signals for protocol, risk, KPI, and treasury decisions.
- FR-M2: Hyperimpact inputs must be consumable by hubs, governance systems, and treasury systems as advisory signals.
- FR-M3: Hyperimpact must not directly mutate task routing decisions outside approved policy-bundle mechanisms.
- FR-M4: The system must support private or delayed KPI evidence through ghost-state commitments when markets depend on sensitive inputs.

### 12.7 Governance, evaluation, and memory requirements

- FR-C1: The system must define machine-readable policy bundles for routing, privacy, evaluation, and memory behavior.
- FR-C2: Every production route decision must reference the policy bundle in force at execution time.
- FR-C3: The system must maintain evaluator loops that score cost, latency, quality, compliance, and failure modes.
- FR-C4: The system must persist route outcomes, incident outcomes, and policy changes in long-lived memory.
- FR-C5: The system must support bounded experiments and explicit branch advancement rules before production rollout.
- FR-C6: The system must support emergency rollback of policy bundles and provider access.

### 12.8 Observability and operations requirements

- FR-X1: The system must expose metrics for cost, latency, quality, reward accuracy, privacy events, and provider reliability.
- FR-X2: The system must log every route decision with enough metadata to reconstruct why it was chosen.
- FR-X3: The system must expose dispute workflows for reward-root and reveal-policy conflicts.
- FR-X4: The system must support operator dashboards for hub health, device participation, reward backlog, and market signal freshness.
- FR-X5: The system must preserve audit-ready records across public and private workflows without forcing raw-state disclosure.

## 13. Non-Functional Requirements

### 13.1 Reliability

- NFR-R1: The system must degrade gracefully when a device, hub, oracle feed, or external GPU source becomes unavailable.
- NFR-R2: No single device may be a hard dependency for completion of supported task classes.
- NFR-R3: Hubs must support replay-safe retries and deterministic task identifiers.

### 13.2 Security

- NFR-S1: All inter-component communication must be authenticated and encrypted.
- NFR-S2: Private artifacts must never appear in public audit logs in plaintext.
- NFR-S3: Reward-root publication and payout calculation must be tamper-evident.
- NFR-S4: The system must support provider suspension and key rotation without full-network downtime.

### 13.3 Privacy

- NFR-P1: The system must minimize movement of raw private inputs across trust boundaries.
- NFR-P2: The system must support local-first handling for data that can remain on-device.
- NFR-P3: Reveal policies must be explicit, typed, and enforceable.

### 13.4 Performance

- NFR-F1: Route-decision latency must be low enough to preserve value for latency-sensitive inference tasks.
- NFR-F2: Validation overhead must remain bounded relative to task reward.
- NFR-F3: Commitment creation and reveal handling must not turn private workflows into system bottlenecks.

### 13.5 Governance and auditability

- NFR-G1: Every production policy change must be attributable to an approved release event.
- NFR-G2: Every reward-root and commitment-reveal event must have reconstructable lineage.
- NFR-G3: Advisory market inputs must be traceable to their source market definitions and timestamps.

## 14. State Model and Trust Boundaries

### 14.1 Public state

Public state includes:

- reward roots
- commitment roots
- market definitions
- settlement outcomes
- policy-bundle references
- public audit logs

### 14.2 Private state

Private state includes:

- prompts and context packs
- private compute bids
- confidential evaluation traces
- sealed governance artifacts
- private KPI evidence
- device-local execution detail that is not required for public audit

### 14.3 Derived state

Derived state includes:

- provider reputation
- route confidence scores
- expected MEC surplus
- market-informed policy recommendations
- memory summaries and release recommendations

### 14.4 Trust-boundary model

Phase 1 trust boundary:

- software-enforced sidecar privacy
- encrypted local and hub storage
- signed logs and commitments

Phase 2 trust boundary:

- hardware-attested enclave execution for selected private workflows
- stronger provider and feed attestation

Phase 3 trust boundary:

- zk-backed verification for selected commitment and execution claims
- formal dispute resolution for rewards and metric feeds

## 15. Success Metrics

Initial program-level success metrics:

- lower average compute cost for eligible workloads relative to a single-provider baseline
- maintain acceptable task-completion and validation-pass rates for supported workloads
- prevent public disclosure of raw private artifacts in normal operation
- achieve auditable reward-root publication for every reward epoch
- improve routing quality over time through memory and evaluator feedback
- maintain bounded dispute rates for payout and reveal events

Initial phase-1 targets:

- at least 20 percent lower average compute cost on eligible burstable workloads versus a defined centralized baseline
- at least 95 percent successful completion on supported task classes after retry policy
- 100 percent of published reward epochs include auditable reward roots
- 0 plaintext private prompts or context packs in public logs
- fewer than 1 percent of tasks require manual operator intervention after route selection

These targets are release targets, not scientific claims. They may be revised after pilot measurements.

## 16. Threat Model and Risk Controls

Primary risks:

- fake cheap-compute bids
- poisoned model updates or artifacts
- uptime spoofing
- colluding hubs or validators
- manipulated KPI feeds
- market manipulation near settlement
- transcription ambiguity in linguistic artifacts
- binding mismatch between public commitments and private state
- reveal timing abuse or replay
- policy incoherence across routing, evaluation, and memory

Required controls:

- signed provider registration and capability reporting
- reputation and penalty systems for failed or dishonest execution
- objective and policy-based validators
- typed transcription and lineage rules for structured language artifacts
- commitment and reveal rules for all sensitive state crossing public workflows
- independent fallback data sources for price, KPI, and reliability feeds
- emergency pause and provider suspension controls
- explicit branch and rollout gates for policy changes

## 17. Release Phasing

### 17.1 Phase 1: Software-trusted launch

Scope:

- device agent for phones and PCs
- MEC hub orchestrator
- holistic oracle
- Bittensor sidecar integration
- software-enforced ghost-state commitments with encrypted storage
- evaluation, memory, and policy bundles
- Hyperimpact signal consumption for advisory decision support

Out of scope:

- enclave-backed private execution
- zk-backed proof systems
- automatic governance based on market signals

Phase-1 acceptance criteria:

- tasks can be ingested, routed, validated, and rewarded end to end
- private artifacts can be committed and selectively revealed under policy
- hubs can publish auditable reward roots
- sidecar can submit outputs to the base network
- policy bundles can be updated and rolled back safely

### 17.2 Phase 2: Attested private execution

Scope:

- enclave-backed ghost-state execution
- stronger feed and provider attestation
- private compute bids and encrypted artifact transcription
- cross-chain publication and reveal support

Phase-2 acceptance criteria:

- selected private workflows run in attested environments
- attestation evidence is bound to commitment and artifact lineage
- sensitive bid and KPI paths remain private through execution and settlement

### 17.3 Phase 3: Verifiable privacy and formal disputes

Scope:

- zk-backed verification for selected ghost-state claims
- formal dispute resolution for rewards and metric feeds
- tighter coupling between research governance, market-informed policy, and release controls

Phase-3 acceptance criteria:

- selected private workflows can be verified without full raw-state disclosure
- reward and settlement disputes can be resolved through formal evidence paths
- policy changes carry stronger cryptographic lineage and enforceable proof requirements

## 18. Epic Breakdown

### Epic 1: Core object model and APIs

Deliverables:

- task envelope schema
- compute offer schema
- route decision schema
- artifact bundle schema
- ghost commitment schema
- reward-root schema
- policy-bundle schema

Definition of done:

- all subsystem interfaces consume the same object model
- versioning rules exist for schema evolution

### Epic 2: Device agent

Deliverables:

- registration flow
- capability reporting
- local policy enforcement
- task execution client
- metrics and result reporting

Definition of done:

- supported devices can receive, execute, and return bounded work under local constraints

### Epic 3: MEC hub orchestrator

Deliverables:

- route scoring engine
- fallback engine
- validator integration
- reward-root generation
- operational controls

Definition of done:

- hubs can optimize routes against price, reliability, and privacy constraints and settle rewards

### Epic 4: Oracle and provider registry

Deliverables:

- source adapters
- normalization logic
- freshness scoring
- history storage

Definition of done:

- route scoring is driven by normalized, auditable provider data

### Epic 5: Ghost-state privacy sidecar

Deliverables:

- commitment creation
- private artifact store
- reveal engine
- typed lineage model

Definition of done:

- private state can cross public workflows without raw disclosure

### Epic 6: Bittensor sidecar

Deliverables:

- job ingestion adapter
- internal task mapping
- output publication
- reward receipt and payout logic

Definition of done:

- work can enter from the base network and settle back into it through the sidecar

### Epic 7: Evaluation, memory, and governance surface

Deliverables:

- evaluator loop framework
- memory store
- policy-bundle compiler
- release and rollback workflow

Definition of done:

- route quality and policy quality improve through retained evidence rather than ad hoc operator judgment

### Epic 8: Hyperimpact integration

Deliverables:

- market-signal ingest
- advisory policy inputs
- treasury and governance reporting hooks

Definition of done:

- market signals can inform policy and hedging without bypassing runtime controls

### Epic 9: Observability, audit, and disputes

Deliverables:

- system dashboards
- audit log pipeline
- dispute workflows
- incident response controls

Definition of done:

- operators and auditors can reconstruct route, reward, and reveal decisions

## 19. Implementation Sequence

Recommended build order:

1. Core object model and policy-bundle format
2. MEC hub orchestrator with stubbed providers
3. Device agent with bounded execution
4. Oracle and provider registry
5. Reward-root and audit-log pipeline
6. Bittensor sidecar integration
7. Ghost-state commitments and private artifact store
8. Evaluator and memory loop
9. Hyperimpact advisory integration
10. Attestation and later proof systems

This order preserves the control-plane thesis. Routing, policy, validation, and auditability must exist before privacy hardening and market expansion are useful.

## 20. Default Product Decisions

These defaults apply unless superseded by later design documents:

- Hyperimpact is advisory only in phase 1.
- Hubs, not devices, own final route selection.
- Devices may reject work based on local resource and privacy policy.
- Reward roots are the public unit of contribution and payout audit.
- Every private artifact that affects a public outcome must have a typed commitment.
- Memory is product infrastructure, not a convenience feature.
- Evaluation governs survival of policies, routes, and experiments.

## 21. Open Design Work

The following areas require follow-on design docs after this PRD:

- detailed incentive and payout formula design
- exact validator and scoring methodology by workload class
- commitment format and proof format selection
- enclave vendor and attestation strategy
- Bittensor subnet integration details
- Hyperimpact market-definition standards for AI-native KPIs
- device trust and anti-sybil strategy
- schema versioning and migration policy

## 22. Immediate Next Documents

This PRD should be followed by:

- a technical architecture spec for the MEC hub and route-scoring engine
- an interface spec for the shared object model
- a [ghost-state protocol spec](./ghost-state-protocol-spec.md)
- a Bittensor sidecar integration spec
- an evaluator and memory design spec
- an operations and threat-response runbook