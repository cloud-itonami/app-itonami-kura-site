export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kura-site" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-site-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kurasiteontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuraSite" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kura Site Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the kura storage network public site, tracking blueprint classification, epistemic claim provenance, design quality audits, and deployment surfaces." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kuraSiteOntologyToRepositoryAnchor",
    "fromObject": "BlueprintRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kuraSiteOntologyToCanonicalParent",
    "fromObject": "BlueprintRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/kura-site-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BlueprintRecord": "entityId",
  "ClaimRecord": "entityId",
  "DesignAuditResult": "entityId",
  "PageSection": "entityId",
  "SourceArtifact": "entityId",
  "DeploymentSurface": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "classify-claim-epistemic-status": {
    "objectType": "ClaimRecord",
    "primaryKey": "entityId"
  },
  "flag-contention-risk-surface": {
    "objectType": "ClaimRecord",
    "primaryKey": "entityId"
  },
  "promote-section-to-rendered-page": {
    "objectType": "PageSection",
    "primaryKey": "entityId"
  },
  "register-blueprint-classification": {
    "objectType": "BlueprintRecord",
    "primaryKey": "entityId"
  },
  "run-design-quality-audit": {
    "objectType": "DesignAuditResult",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
