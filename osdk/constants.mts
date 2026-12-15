export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1811" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-181-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityprintingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1811" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Printing Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISIC Rev.5 1811 press-production ontology covering color-managed offset, digital, and flexographic print runs with robotics-assisted press-feed, quality inspection, finishing/binding, and append-only" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-printing-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PrintRun": "entityId",
  "PressStation": "entityId",
  "ColorProfile": "entityId",
  "QualityInspection": "entityId",
  "FinishingOrder": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "start-print-run": {
    "objectType": "PrintRun",
    "primaryKey": "entityId"
  },
  "complete-print-run": {
    "objectType": "PrintRun",
    "primaryKey": "entityId"
  },
  "certify-press-station": {
    "objectType": "PressStation",
    "primaryKey": "entityId"
  },
  "record-quality-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "entityId"
  },
  "issue-finishing-order": {
    "objectType": "FinishingOrder",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
