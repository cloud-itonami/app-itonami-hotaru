export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hotaru" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hotaru-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hotaruinpsubstratecommons" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHotaru" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hotaru III-V Substrate Commons" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the open-publication datafication commons governing InP substrate design, synthesis, crystal growth, wafering, and surface preparation knowledge artifacts under ADR-2605265500 R4+ re-eval" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hotaru-inp-substrate-commons-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SubstrateProcessStage": "entityId",
  "CrystalGrowthDesign": "entityId",
  "WaferSpecification": "entityId",
  "PrecursorSafetyAttestation": "entityId",
  "ProcessKnowledgeRecord": "entityId",
  "SilenHotaruReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-knowledge-record": {
    "objectType": "ProcessKnowledgeRecord",
    "primaryKey": "entityId"
  },
  "validate-crystal-growth-design": {
    "objectType": "CrystalGrowthDesign",
    "primaryKey": "entityId"
  },
  "renew-safety-attestation": {
    "objectType": "PrecursorSafetyAttestation",
    "primaryKey": "entityId"
  },
  "approve-hotaru-review": {
    "objectType": "SilenHotaruReview",
    "primaryKey": "entityId"
  },
  "flag-wafer-not-epi-ready": {
    "objectType": "WaferSpecification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
