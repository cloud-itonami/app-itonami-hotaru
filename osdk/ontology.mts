import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCrystalGrowthDesign = defineObject({
  apiName: "CrystalGrowthDesign",
  displayName: "Crystal Growth Design",
  pluralDisplayName: "Crystal Growth Designs",
  description: "Design record for single-crystal boule growth (LEC / VGF / VB) of InP substrate material.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    growthMethod: str(),
    targetDopantConcentration: dbl(),
    bouleDiameterMm: dbl(),
    designTimestamp: ts(),
    epiReady: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrecursorSafetyAttestation = defineObject({
  apiName: "PrecursorSafetyAttestation",
  displayName: "Precursor Safety Attestation",
  pluralDisplayName: "Precursor Safety Attestations",
  description: "Safety attestation record for In and P precursor handling during synthesis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    precursorType: str(),
    hazardLevel: str(),
    attestationExpiry: ts(),
    lastRenewal: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessKnowledgeRecord = defineObject({
  apiName: "ProcessKnowledgeRecord",
  displayName: "Process Knowledge Record",
  pluralDisplayName: "Process Knowledge Records",
  description: "Open-published process knowledge artifact covering synthesis, growth, wafering, or surface-prep stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processStage: str(),
    openMaturity: str(),
    knowledgeDigest: str(),
    publishedAt: ts(),
    isPublic: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenHotaruReview = defineObject({
  apiName: "SilenHotaruReview",
  displayName: "Silicon-Hotaru Review",
  pluralDisplayName: "Silicon-Hotaru Reviews",
  description: "Governance review record evaluating a design or knowledge artifact against ADR-2605265500 §2 constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewStatus: str(),
    reviewerActorDid: str(),
    reviewTimestamp: ts(),
    manufacturingProhibited: bool(),
    reviewDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubstrateProcessStage = defineObject({
  apiName: "SubstrateProcessStage",
  displayName: "Substrate Process Stage",
  pluralDisplayName: "Substrate Process Stages",
  description: "Node in the InP substrate chain representing a discrete fabrication or datafication stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stageName: str(),
    stageOrder: int(),
    openMaturity: str(),
    activationTimestamp: ts(),
    isOperational: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaferSpecification = defineObject({
  apiName: "WaferSpecification",
  displayName: "Wafer Specification",
  pluralDisplayName: "Wafer Specifications",
  description: "Specification record for an InP wafer including dimensions, orientation, and epi-readiness criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waferDiameterMm: dbl(),
    crystalOrientation: str(),
    epiReadySurface: bool(),
    specificationDigest: str(),
    createdTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGrowthDesignForStage = defineLink({
  apiName: "growthDesignForStage",
  one: {
    object: objCrystalGrowthDesign,
    metadata: {
      apiName: "parentStage",
      displayName: "parentStage",
      pluralDisplayName: "parentStage",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubstrateProcessStage,
    metadata: {
      apiName: "childDesigns",
      displayName: "childDesigns",
      pluralDisplayName: "childDesigns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyAttestationCoversStage = defineLink({
  apiName: "safetyAttestationCoversStage",
  one: {
    object: objPrecursorSafetyAttestation,
    metadata: {
      apiName: "parentStage",
      displayName: "parentStage",
      pluralDisplayName: "parentStage",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubstrateProcessStage,
    metadata: {
      apiName: "childAttestations",
      displayName: "childAttestations",
      pluralDisplayName: "childAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKnowledgeRecordForStage = defineLink({
  apiName: "knowledgeRecordForStage",
  one: {
    object: objProcessKnowledgeRecord,
    metadata: {
      apiName: "parentStage",
      displayName: "parentStage",
      pluralDisplayName: "parentStage",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubstrateProcessStage,
    metadata: {
      apiName: "childRecords",
      displayName: "childRecords",
      pluralDisplayName: "childRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewEvaluatesDesign = defineLink({
  apiName: "reviewEvaluatesDesign",
  one: {
    object: objSilenHotaruReview,
    metadata: {
      apiName: "parentDesign",
      displayName: "parentDesign",
      pluralDisplayName: "parentDesign",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrystalGrowthDesign,
    metadata: {
      apiName: "childReviews",
      displayName: "childReviews",
      pluralDisplayName: "childReviews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWaferSpecDerivedFromDesign = defineLink({
  apiName: "waferSpecDerivedFromDesign",
  one: {
    object: objWaferSpecification,
    metadata: {
      apiName: "parentDesign",
      displayName: "parentDesign",
      pluralDisplayName: "parentDesign",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrystalGrowthDesign,
    metadata: {
      apiName: "childSpecs",
      displayName: "childSpecs",
      pluralDisplayName: "childSpecs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hotaruInpSubstrateCommonsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hotaruInpSubstrateCommonsGovernedRecords",
      displayName: "hotaruInpSubstrateCommonsGovernedRecords",
      pluralDisplayName: "hotaruInpSubstrateCommonsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrystalGrowthDesign,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hotaruInpSubstrateCommonsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hotaruInpSubstrateCommonsDomainItems",
      displayName: "hotaruInpSubstrateCommonsDomainItems",
      pluralDisplayName: "hotaruInpSubstrateCommonsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrystalGrowthDesign,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveHotaruReview = defineCreateObjectAction({
  objectType: objSilenHotaruReview,
  apiName: "approve-hotaru-review",
  displayName: "Approve Hotaru Review",
  description: "Approve a governance review record, confirming compliance with ADR-2605265500 §2 constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewStatus: reqStr(),
    reviewerActorDid: reqStr(),
    reviewTimestamp: reqTs(),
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
  description: "Mark a wafer specification as not meeting epi-ready surface criteria.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waferDiameterMm: reqDbl(),
    crystalOrientation: reqStr(),
    epiReadySurface: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishKnowledgeRecord = defineCreateObjectAction({
  objectType: objProcessKnowledgeRecord,
  apiName: "publish-knowledge-record",
  displayName: "Publish Knowledge Record",
  description: "Publish a process knowledge record to the open-source commons.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processStage: reqStr(),
    openMaturity: reqStr(),
    knowledgeDigest: reqStr(),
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
  description: "Renew an expired precursor safety attestation with updated hazard assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    precursorType: reqStr(),
    hazardLevel: reqStr(),
    attestationExpiry: reqTs(),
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
  description: "Run validation checks on a crystal growth design and compute the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    growthMethod: reqStr(),
    targetDopantConcentration: reqDbl(),
    bouleDiameterMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
