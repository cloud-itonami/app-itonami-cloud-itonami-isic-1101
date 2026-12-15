export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1101" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-110-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.spiritsdistillingplantops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1101" as const;
export const ONTOLOGY_DISPLAY_NAME = "Spirits Distilling Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 1101 spirits distilling plant-operations coordination covering batch lifecycle, quality gates, excise compliance, and governor-gated action workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/spirits-distilling-plant-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DistillationBatch": "batchId",
  "QualityCheckRecord": "checkId",
  "ExciseTaxStatement": "statementId",
  "TaxMarkApplication": "markId",
  "LabelApproval": "approvalId",
  "ShipmentRecord": "shipmentId"
} as const;
export const ACTION_BINDINGS = {
  "advance-batch-phase": {
    "objectType": "DistillationBatch",
    "primaryKey": "batchId"
  },
  "record-quality-check": {
    "objectType": "QualityCheckRecord",
    "primaryKey": "checkId"
  },
  "sign-off-excise-statement": {
    "objectType": "ExciseTaxStatement",
    "primaryKey": "statementId"
  },
  "apply-tax-mark": {
    "objectType": "TaxMarkApplication",
    "primaryKey": "markId"
  },
  "approve-label": {
    "objectType": "LabelApproval",
    "primaryKey": "approvalId"
  },
  "dispatch-shipment": {
    "objectType": "ShipmentRecord",
    "primaryKey": "shipmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
