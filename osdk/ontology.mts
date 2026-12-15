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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1101 under ADR-2608130100 and ADR-0093.",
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

export const objDistillationBatch = defineObject({
  apiName: "DistillationBatch",
  displayName: "Distillation Batch",
  pluralDisplayName: "Distillation Batchs",
  description: "A single production batch of spirits tracked through the full lifecycle from receipt to shipment.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    batchName: str(),
    spiritType: str(),
    productionDate: ts(),
    currentPhase: str(),
    volumeLiters: dbl(),
    isGovernorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityCheckRecord = defineObject({
  apiName: "QualityCheckRecord",
  displayName: "Quality Check Record",
  pluralDisplayName: "Quality Check Records",
  description: "A quality inspection record associated with a distillation batch.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    inspectorName: str(),
    checkTimestamp: ts(),
    passRate: dbl(),
    defectCount: int(),
    notes: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExciseTaxStatement = defineObject({
  apiName: "ExciseTaxStatement",
  displayName: "Excise Tax Statement",
  pluralDisplayName: "Excise Tax Statements",
  description: "Regulatory excise-tax filing for a distillation batch requiring human sign-off.",
  primaryKeyPropertyApiName: "statementId",
  titlePropertyApiName: "statementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statementId: str(),
    proofAbvPercent: dbl(),
    ageStatementMonths: int(),
    taxAmount: dbl(),
    signOffOperator: str(),
    signOffTimestamp: ts(),
    isCompliant: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxMarkApplication = defineObject({
  apiName: "TaxMarkApplication",
  displayName: "Tax Mark Application",
  pluralDisplayName: "Tax Mark Applications",
  description: "Application of a regulatory tax mark to a batch for excise compliance.",
  primaryKeyPropertyApiName: "markId",
  titlePropertyApiName: "markId",
  implementsInterfaces: interfaceMapping,
  properties: {
    markId: str(),
    markCode: str(),
    applicationDate: ts(),
    regulatoryBody: str(),
    isValid: bool(),
    statementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabelApproval = defineObject({
  apiName: "LabelApproval",
  displayName: "Label Approval",
  pluralDisplayName: "Label Approvals",
  description: "Approval record for product labeling on a spirits batch.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    labelText: str(),
    approverName: str(),
    approvalTimestamp: ts(),
    isRejected: bool(),
    statementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentRecord = defineObject({
  apiName: "ShipmentRecord",
  displayName: "Shipment Record",
  pluralDisplayName: "Shipment Records",
  description: "Final shipment record for a completed distillation batch.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destination: str(),
    carrierName: str(),
    shipDate: ts(),
    totalBottles: int(),
    isDelivered: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchQualityChecks = defineLink({
  apiName: "batchQualityChecks",
  one: {
    object: objDistillationBatch,
    metadata: {
      apiName: "qualityCheckRecords",
      displayName: "qualityCheckRecords",
      pluralDisplayName: "qualityCheckRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityCheckRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchExciseStatements = defineLink({
  apiName: "batchExciseStatements",
  one: {
    object: objDistillationBatch,
    metadata: {
      apiName: "exciseStatements",
      displayName: "exciseStatements",
      pluralDisplayName: "exciseStatements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExciseTaxStatement,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkStatementTaxMarks = defineLink({
  apiName: "statementTaxMarks",
  one: {
    object: objExciseTaxStatement,
    metadata: {
      apiName: "taxMarks",
      displayName: "taxMarks",
      pluralDisplayName: "taxMarks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxMarkApplication,
    metadata: {
      apiName: "parentStatement",
      displayName: "parentStatement",
      pluralDisplayName: "parentStatement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statementId",
});

export const linkStatementLabelApprovals = defineLink({
  apiName: "statementLabelApprovals",
  one: {
    object: objExciseTaxStatement,
    metadata: {
      apiName: "labelApprovals",
      displayName: "labelApprovals",
      pluralDisplayName: "labelApprovals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabelApproval,
    metadata: {
      apiName: "parentStatement",
      displayName: "parentStatement",
      pluralDisplayName: "parentStatement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statementId",
});

export const linkBatchShipments = defineLink({
  apiName: "batchShipments",
  one: {
    object: objDistillationBatch,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const actionAdvanceBatchPhase = defineCreateObjectAction({
  objectType: objDistillationBatch,
  apiName: "advance-batch-phase",
  displayName: "Advance Batch Phase",
  description: "Advance a distillation batch to the next lifecycle phase, gated by the spirits-distilling-governor.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    batchName: reqStr(),
    spiritType: reqStr(),
    productionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityCheck = defineCreateObjectAction({
  objectType: objQualityCheckRecord,
  apiName: "record-quality-check",
  displayName: "Record Quality Check",
  description: "Log a new quality inspection result against a batch.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    inspectorName: reqStr(),
    checkTimestamp: reqTs(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignOffExciseStatement = defineCreateObjectAction({
  objectType: objExciseTaxStatement,
  apiName: "sign-off-excise-statement",
  displayName: "Sign Off Excise Statement",
  description: "Plant operator signs off on an excise tax statement for regulatory compliance.",
  status: "active",
  parameterConfiguration: {
    statementId: reqStr(),
    proofAbvPercent: reqDbl(),
    ageStatementMonths: reqInt(),
    taxAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyTaxMark = defineCreateObjectAction({
  objectType: objTaxMarkApplication,
  apiName: "apply-tax-mark",
  displayName: "Apply Tax Mark",
  description: "Apply a regulatory tax mark to a batch following excise statement approval.",
  status: "active",
  parameterConfiguration: {
    markId: reqStr(),
    markCode: reqStr(),
    applicationDate: reqTs(),
    regulatoryBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveLabel = defineCreateObjectAction({
  objectType: objLabelApproval,
  apiName: "approve-label",
  displayName: "Approve Label",
  description: "Approve or reject a product label for a spirits batch.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    labelText: reqStr(),
    approverName: reqStr(),
    approvalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objShipmentRecord,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Dispatch a completed batch for shipment after all compliance gates are satisfied.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destination: reqStr(),
    carrierName: reqStr(),
    shipDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
