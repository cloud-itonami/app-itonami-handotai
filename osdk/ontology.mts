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

export const objSemiconductorComponent = defineObject({
  apiName: "SemiconductorComponent",
  displayName: "Semiconductor Component",
  pluralDisplayName: "Semiconductor Components",
  description: "A discrete semiconductor part tracked through its lifecycle from procurement to deployment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partNumber: str(),
    manufacturer: str(),
    stockQuantity: int(),
    unitPrice: dbl(),
    lastUpdated: ts(),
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

export const objManufacturingLot = defineObject({
  apiName: "ManufacturingLot",
  displayName: "Manufacturing Lot",
  pluralDisplayName: "Manufacturing Lots",
  description: "A production lot of semiconductor components with traceability and yield tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotNumber: str(),
    yieldRate: dbl(),
    defectCount: int(),
    productionDate: ts(),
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

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A quality inspection event performed on a manufacturing lot or component batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionType: str(),
    passRate: dbl(),
    inspectorId: str(),
    inspectionDate: ts(),
    isCertified: bool(),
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

export const objSupplyChainNode = defineObject({
  apiName: "SupplyChainNode",
  displayName: "Supply Chain Node",
  pluralDisplayName: "Supply Chain Nodes",
  description: "A node in the semiconductor supply chain representing a facility, distributor, or logistics point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    nodeType: str(),
    capacity: int(),
    operationalStatus: str(),
    lastSyncedAt: ts(),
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

export const objHandotaiAppview = defineObject({
  apiName: "HandotaiAppview",
  displayName: "Handotai Appview",
  pluralDisplayName: "Handotai Appviews",
  description: "A deployed Cloudflare Worker appview serving the handotai frontend application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentId: str(),
    frontendFramework: str(),
    isLive: bool(),
    deployedAt: ts(),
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

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "Identity and descriptor artifact for a handotai actor in the etzhayyim west tree.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    westPath: str(),
    manifestVersion: str(),
    isActive: bool(),
    registeredAt: ts(),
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

export const linkComponentBelongsToLot = defineLink({
  apiName: "componentBelongsToLot",
  one: {
    object: objSemiconductorComponent,
    metadata: {
      apiName: "lotRecord",
      displayName: "lotRecord",
      pluralDisplayName: "lotRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingLot,
    metadata: {
      apiName: "componentRecords",
      displayName: "componentRecords",
      pluralDisplayName: "componentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLotHasInspection = defineLink({
  apiName: "lotHasInspection",
  one: {
    object: objManufacturingLot,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspection,
    metadata: {
      apiName: "lotRecord",
      displayName: "lotRecord",
      pluralDisplayName: "lotRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeSuppliesComponent = defineLink({
  apiName: "nodeSuppliesComponent",
  one: {
    object: objSupplyChainNode,
    metadata: {
      apiName: "componentRecords",
      displayName: "componentRecords",
      pluralDisplayName: "componentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSemiconductorComponent,
    metadata: {
      apiName: "supplyNode",
      displayName: "supplyNode",
      pluralDisplayName: "supplyNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewDeploysActor = defineLink({
  apiName: "appviewDeploysActor",
  one: {
    object: objHandotaiAppview,
    metadata: {
      apiName: "actorManifest",
      displayName: "actorManifest",
      pluralDisplayName: "actorManifest",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "appviewRecords",
      displayName: "appviewRecords",
      pluralDisplayName: "appviewRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeHostsAppview = defineLink({
  apiName: "nodeHostsAppview",
  one: {
    object: objSupplyChainNode,
    metadata: {
      apiName: "appviewRecords",
      displayName: "appviewRecords",
      pluralDisplayName: "appviewRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHandotaiAppview,
    metadata: {
      apiName: "hostNode",
      displayName: "hostNode",
      pluralDisplayName: "hostNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "semiconductorSupplyChainToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "semiconductorSupplyChainGovernedRecords",
      displayName: "semiconductorSupplyChainGovernedRecords",
      pluralDisplayName: "semiconductorSupplyChainGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSemiconductorComponent,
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
  apiName: "semiconductorSupplyChainToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "semiconductorSupplyChainDomainItems",
      displayName: "semiconductorSupplyChainDomainItems",
      pluralDisplayName: "semiconductorSupplyChainDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSemiconductorComponent,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterManufacturingLot = defineCreateObjectAction({
  objectType: objManufacturingLot,
  apiName: "register-manufacturing-lot",
  displayName: "Register Manufacturing Lot",
  description: "Registers a new manufacturing lot with yield rate, defect count, and validation digest for supply chain traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotNumber: reqStr(),
    yieldRate: reqDbl(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "record-quality-inspection",
  displayName: "Record Quality Inspection",
  description: "Records a quality inspection event against a manufacturing lot, capturing pass rate, inspector identity, and certification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionType: reqStr(),
    passRate: reqDbl(),
    inspectorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateComponentStock = defineCreateObjectAction({
  objectType: objSemiconductorComponent,
  apiName: "update-component-stock",
  displayName: "Update Component Stock",
  description: "Updates the stock quantity and unit price of a semiconductor component, enforcing egress-permitted posture checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partNumber: reqStr(),
    manufacturer: reqStr(),
    stockQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifySupplyChainNode = defineCreateObjectAction({
  objectType: objSupplyChainNode,
  apiName: "certify-supply-chain-node",
  displayName: "Certify Supply Chain Node",
  description: "Certifies a supply chain node as operational by validating capacity, operational status, and synchronization recency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    nodeType: reqStr(),
    capacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAppview = defineCreateObjectAction({
  objectType: objHandotaiAppview,
  apiName: "deploy-appview",
  displayName: "Deploy Appview",
  description: "Deploys a new version of the handotai appview to Cloudflare Workers, recording deployment metadata and execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentId: reqStr(),
    frontendFramework: reqStr(),
    isLive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "register-actor-manifest",
  displayName: "Register Actor Manifest",
  description: "Registers a new actor manifest with DID identifier, west path, and manifest version for identity governance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    westPath: reqStr(),
    manifestVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
