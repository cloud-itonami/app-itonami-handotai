export const REPO_FULL_NAME = "cloud-itonami/app-itonami-handotai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-handotai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.handotaisemiconductorsupplychain" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHandotai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Handotai Semiconductor Supply Chain Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking semiconductor supply-chain entities, components, and manufacturing workflows within the handotai appview platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/handotai-semiconductor-supply-chain-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HandotaiAppview": "entityId",
  "SemiconductorComponent": "entityId",
  "ManufacturingLot": "entityId",
  "SupplyChainNode": "entityId",
  "QualityInspection": "entityId",
  "ActorManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-manufacturing-lot": {
    "objectType": "ManufacturingLot",
    "primaryKey": "entityId"
  },
  "update-component-stock": {
    "objectType": "SemiconductorComponent",
    "primaryKey": "entityId"
  },
  "record-quality-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "entityId"
  },
  "certify-supply-chain-node": {
    "objectType": "SupplyChainNode",
    "primaryKey": "entityId"
  },
  "deploy-appview": {
    "objectType": "HandotaiAppview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
