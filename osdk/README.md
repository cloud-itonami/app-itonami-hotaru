<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hotaru — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hotaru-v1`
- **Display Name**: Hotaru III-V Substrate Commons
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hotaruInpSubstrateCommonsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hotaruInpSubstrateCommonsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CrystalGrowthDesign` (PK: `entityId`) — Design record for single-crystal boule growth (LEC / VGF / VB) of InP substrate material.
- `PrecursorSafetyAttestation` (PK: `entityId`) — Safety attestation record for In and P precursor handling during synthesis.
- `ProcessKnowledgeRecord` (PK: `entityId`) — Open-published process knowledge artifact covering synthesis, growth, wafering, or surface-prep stages.
- `SilenHotaruReview` (PK: `entityId`) — Governance review record evaluating a design or knowledge artifact against ADR-2605265500 §2 constraints.
- `SubstrateProcessStage` (PK: `entityId`) — Node in the InP substrate chain representing a discrete fabrication or datafication stage.
- `WaferSpecification` (PK: `entityId`) — Specification record for an InP wafer including dimensions, orientation, and epi-readiness criteria.
