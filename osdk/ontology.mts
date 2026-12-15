import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-hotaru under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSubstrateProcessStage = defineObject({
  apiName: "SubstrateProcessStage",
  displayName: "Substrate Process Stage",
  pluralDisplayName: "Substrate Process Stages",
  description: "A discrete stage in the InP substrate chain (synthesis, bulk-growth, wafering, surface-prep) with open-maturity classification and governance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stageName: str(),
    maturityLevel: str(),
    governanceGate: str(),
    isPublicationReady: bool(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrystalGrowthDesign = defineObject({
  apiName: "CrystalGrowthDesign",
  displayName: "Crystal Growth Design",
  pluralDisplayName: "Crystal Growth Designs",
  description: "A design artifact for single-crystal InP boule growth via LEC, VGF, or VB methods, capturing thermal gradients, dopant profiles, and dislocation density targets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    growthMethod: str(),
    dopantProfile: str(),
    targetDislocationDensity: dbl(),
    thermalGradientKperCm: dbl(),
    isSimulationValidated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaferSpecification = defineObject({
  apiName: "WaferSpecification",
  displayName: "Wafer Specification",
  pluralDisplayName: "Wafer Specifications",
  description: "A specification artifact for an InP wafer lot including orientation, diameter, surface finish, and epitaxial readiness criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waferDiameterMm: int(),
    crystalOrientation: str(),
    surfaceFinishRaNm: dbl(),
    epiReadyGrade: str(),
    lotQuantity: int(),
    isEpiReady: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrecursorSafetyAttestation = defineObject({
  apiName: "PrecursorSafetyAttestation",
  displayName: "Precursor Safety Attestation",
  pluralDisplayName: "Precursor Safety Attestations",
  description: "A safety attestation artifact for phosphorus and indium precursor handling, documenting hazard classification, PPE requirements, and storage conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    precursorName: str(),
    hazardClass: str(),
    storageTemperatureCelsius: dbl(),
    ppeRequirementLevel: str(),
    attestationExpiry: ts(),
    isAttestationCurrent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessKnowledgeRecord = defineObject({
  apiName: "ProcessKnowledgeRecord",
  displayName: "Process Knowledge Record",
  pluralDisplayName: "Process Knowledge Records",
  description: "A knowledge artifact capturing process parameters, observations, and lessons learned from substrate processing stages, intended for open commons publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    knowledgeCategory: str(),
    processParameters: str(),
    confidenceScore: dbl(),
    isPeerReviewed: bool(),
    publicationStatus: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenHotaruReview = defineObject({
  apiName: "SilenHotaruReview",
  displayName: "Silicon-Hotaru Review",
  pluralDisplayName: "Silicon-Hotaru Reviews",
  description: "A governance review artifact cross-referencing Hotaru III-V substrate knowledge against the Iwakura/Fuigo indirect-transition silicon track (ADR-2605242500) for coherence and non-d",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewScope: str(),
    siliconTrackReference: str(),
    overlapFindings: str(),
    reviewerCount: int(),
    isApproved: bool(),
    reviewCompletedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStageContainsDesign = defineLink({
  apiName: "stageContainsDesign",
  one: {
    object: objSubstrateProcessStage,
    metadata: {
      apiName: "designs",
      displayName: "designs",
      pluralDisplayName: "designs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrystalGrowthDesign,
    metadata: {
      apiName: "stage",
      displayName: "stage",
      pluralDisplayName: "stage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignYieldsWafer = defineLink({
  apiName: "designYieldsWafer",
  one: {
    object: objCrystalGrowthDesign,
    metadata: {
      apiName: "waferSpecs",
      displayName: "waferSpecs",
      pluralDisplayName: "waferSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaferSpecification,
    metadata: {
      apiName: "design",
      displayName: "design",
      pluralDisplayName: "design",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStageRequiresAttestation = defineLink({
  apiName: "stageRequiresAttestation",
  one: {
    object: objSubstrateProcessStage,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrecursorSafetyAttestation,
    metadata: {
      apiName: "stage",
      displayName: "stage",
      pluralDisplayName: "stage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStageDocumentsKnowledge = defineLink({
  apiName: "stageDocumentsKnowledge",
  one: {
    object: objSubstrateProcessStage,
    metadata: {
      apiName: "knowledgeRecords",
      displayName: "knowledgeRecords",
      pluralDisplayName: "knowledgeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessKnowledgeRecord,
    metadata: {
      apiName: "stage",
      displayName: "stage",
      pluralDisplayName: "stage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewCoversStage = defineLink({
  apiName: "reviewCoversStage",
  one: {
    object: objSilenHotaruReview,
    metadata: {
      apiName: "coveredStages",
      displayName: "coveredStages",
      pluralDisplayName: "coveredStages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubstrateProcessStage,
    metadata: {
      apiName: "review",
      displayName: "review",
      pluralDisplayName: "review",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishKnowledgeRecord = defineCreateObjectAction({
  objectType: objProcessKnowledgeRecord,
  apiName: "publish-knowledge-record",
  displayName: "Publish Knowledge Record",
  description: "Transitions a ProcessKnowledgeRecord from reviewed status to published, making it available in the open commons. Requires peer review boolean to be true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    knowledgeCategory: reqStr(),
    processParameters: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateCrystalGrowthDesign = defineCreateObjectAction({
  objectType: objCrystalGrowthDesign,
  apiName: "validate-crystal-growth-design",
  displayName: "Validate Crystal Growth Design",
  description: "Marks a CrystalGrowthDesign as simulation-validated after running the wafer_fab_design state machine cell. Sets isSimulationValidated to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    growthMethod: reqStr(),
    dopantProfile: reqStr(),
    targetDislocationDensity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewSafetyAttestation = defineCreateObjectAction({
  objectType: objPrecursorSafetyAttestation,
  apiName: "renew-safety-attestation",
  displayName: "Renew Safety Attestation",
  description: "Extends the attestationExpiry timestamp by one year and sets isAttestationCurrent to true, following the precursor_safety state machine cell.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    precursorName: reqStr(),
    hazardClass: reqStr(),
    storageTemperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHotaruReview = defineCreateObjectAction({
  objectType: objSilenHotaruReview,
  apiName: "approve-hotaru-review",
  displayName: "Approve Hotaru Review",
  description: "Sets isApproved to true and records the reviewCompletedAt timestamp, signifying governance sign-off for the review scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewScope: reqStr(),
    siliconTrackReference: reqStr(),
    overlapFindings: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagWaferNotEpiReady = defineCreateObjectAction({
  objectType: objWaferSpecification,
  apiName: "flag-wafer-not-epi-ready",
  displayName: "Flag Wafer Not Epi-Ready",
  description: "Sets isEpiReady to false and records a surface finish deviation, triggering re-inspection workflow through the commons_readiness state machine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waferDiameterMm: reqInt(),
    crystalOrientation: reqStr(),
    surfaceFinishRaNm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
