<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-handotai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-handotai-v1`
- **Display Name**: Handotai Semiconductor Supply Chain
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `semiconductorSupplyChainToRepositoryAnchor` -> `gov.RepositoryAnchor`, `semiconductorSupplyChainToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SemiconductorComponent` (PK: `entityId`) — A discrete semiconductor part tracked through its lifecycle from procurement to deployment.
- `ManufacturingLot` (PK: `entityId`) — A production lot of semiconductor components with traceability and yield tracking.
- `QualityInspection` (PK: `entityId`) — A quality inspection event performed on a manufacturing lot or component batch.
- `SupplyChainNode` (PK: `entityId`) — A node in the semiconductor supply chain representing a facility, distributor, or logistics point.
- `HandotaiAppview` (PK: `entityId`) — A deployed Cloudflare Worker appview serving the handotai frontend application.
- `ActorManifest` (PK: `entityId`) — Identity and descriptor artifact for a handotai actor in the etzhayyim west tree.
