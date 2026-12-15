export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kura-site" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-site-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kurasiteontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuraSite" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kura Storage Network Public Surface" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kura storage network's public-facing site, governing the distinction between measured and modelled claims, page construction artifacts, and deployment surface." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kura-site-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClaimRecord": "entityId",
  "PageSection": "entityId",
  "DesignAuditResult": "entityId",
  "DeploymentSurface": "entityId",
  "BlueprintRecord": "entityId",
  "SourceArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "classify-claim-epistemic-status": {
    "objectType": "ClaimRecord",
    "primaryKey": "entityId"
  },
  "run-design-quality-audit": {
    "objectType": "DesignAuditResult",
    "primaryKey": "entityId"
  },
  "register-blueprint-classification": {
    "objectType": "BlueprintRecord",
    "primaryKey": "entityId"
  },
  "promote-section-to-rendered-page": {
    "objectType": "PageSection",
    "primaryKey": "entityId"
  },
  "flag-contention-risk-surface": {
    "objectType": "DeploymentSurface",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
