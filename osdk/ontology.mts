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
  description: "Common governed interface for cloud-itonami/app-itonami-handotai under ADR-2608130100 and ADR-0093.",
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

export const objHandotaiAppview = defineObject({
  apiName: "HandotaiAppview",
  displayName: "Handotai Appview",
  pluralDisplayName: "Handotai Appviews",
  description: "The Cloudflare Worker application view that serves the semiconductor supply-chain frontend scaffold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    frontendFramework: str(),
    isDeployed: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSemiconductorComponent = defineObject({
  apiName: "SemiconductorComponent",
  displayName: "Semiconductor Component",
  pluralDisplayName: "Semiconductor Components",
  description: "A semiconductor component tracked in the supply chain, such as a chip, wafer, or packaged IC.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    componentCategory: str(),
    unitPrice: dbl(),
    stockQuantity: int(),
    isObsolete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturingLot = defineObject({
  apiName: "ManufacturingLot",
  displayName: "Manufacturing Lot",
  pluralDisplayName: "Manufacturing Lots",
  description: "A production lot of semiconductor components at a specific fabrication facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    fabFacility: str(),
    yieldRate: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainNode = defineObject({
  apiName: "SupplyChainNode",
  displayName: "Supply Chain Node",
  pluralDisplayName: "Supply Chain Nodes",
  description: "An entity in the semiconductor supply chain such as a foundry, distributor, or design house.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    nodeType: str(),
    region: str(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A quality inspection record performed on a manufacturing lot or component batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionCode: str(),
    result: str(),
    defectCount: int(),
    inspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The descriptor and identity face of the handotai actor, including DID and Kotoba app metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    manifestVersion: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsComponent = defineLink({
  apiName: "containsComponent",
  one: {
    object: objManufacturingLot,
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
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedByNode = defineLink({
  apiName: "producedByNode",
  one: {
    object: objManufacturingLot,
    metadata: {
      apiName: "nodeRecords",
      displayName: "nodeRecords",
      pluralDisplayName: "nodeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyChainNode,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectedLot = defineLink({
  apiName: "inspectedLot",
  one: {
    object: objQualityInspection,
    metadata: {
      apiName: "lotRecords",
      displayName: "lotRecords",
      pluralDisplayName: "lotRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingLot,
    metadata: {
      apiName: "parentInspection",
      displayName: "parentInspection",
      pluralDisplayName: "parentInspection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServesAppview = defineLink({
  apiName: "servesAppview",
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
      apiName: "parentNode",
      displayName: "parentNode",
      pluralDisplayName: "parentNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDescribesActor = defineLink({
  apiName: "describesActor",
  one: {
    object: objActorManifest,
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
      apiName: "parentManifest",
      displayName: "parentManifest",
      pluralDisplayName: "parentManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterManufacturingLot = defineCreateObjectAction({
  objectType: objManufacturingLot,
  apiName: "register-manufacturing-lot",
  displayName: "Register Manufacturing Lot",
  description: "Register a new manufacturing lot with fab facility and yield rate information.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    fabFacility: reqStr(),
    yieldRate: reqDbl(),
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
  description: "Adjust the stock quantity of a semiconductor component.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    componentCategory: reqStr(),
    unitPrice: reqDbl(),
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
  description: "Log a quality inspection result against a manufacturing lot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionCode: reqStr(),
    result: reqStr(),
    defectCount: reqInt(),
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
  description: "Mark a supply chain node as certified for compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    nodeType: reqStr(),
    region: reqStr(),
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
  description: "Trigger a deployment of the handotai appview worker.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    frontendFramework: reqStr(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
