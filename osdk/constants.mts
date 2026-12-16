export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hotaru" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hotaru-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hotaruinpsubstratecommons" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHotaru" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hotaru III-V Substrate Commons" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for open-source III-V / InP substrate design, datafication, and simulation artifacts under ADR-2605265500 §2 manufacturing prohibition." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hotaruInpSubstrateCommonsToRepositoryAnchor",
    "fromObject": "CrystalGrowthDesign",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hotaruInpSubstrateCommonsToCanonicalParent",
    "fromObject": "CrystalGrowthDesign",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/hotaru-inp-substrate-commons-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrystalGrowthDesign": "entityId",
  "PrecursorSafetyAttestation": "entityId",
  "ProcessKnowledgeRecord": "entityId",
  "SilenHotaruReview": "entityId",
  "SubstrateProcessStage": "entityId",
  "WaferSpecification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-hotaru-review": {
    "objectType": "SilenHotaruReview",
    "primaryKey": "entityId"
  },
  "flag-wafer-not-epi-ready": {
    "objectType": "WaferSpecification",
    "primaryKey": "entityId"
  },
  "publish-knowledge-record": {
    "objectType": "ProcessKnowledgeRecord",
    "primaryKey": "entityId"
  },
  "renew-safety-attestation": {
    "objectType": "PrecursorSafetyAttestation",
    "primaryKey": "entityId"
  },
  "validate-crystal-growth-design": {
    "objectType": "CrystalGrowthDesign",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
