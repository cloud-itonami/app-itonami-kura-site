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
  description: "Common governed interface for cloud-itonami/app-itonami-kura-site under ADR-2608130100 and ADR-0093.",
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

export const objClaimRecord = defineObject({
  apiName: "ClaimRecord",
  displayName: "Claim Record",
  pluralDisplayName: "Claim Records",
  description: "A single claim published on the kura site, classified as either measured or modelled, with provenance and falsifiability metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimText: str(),
    classification: str(),
    sourceMethod: str(),
    falsifiabilityNote: str(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPageSection = defineObject({
  apiName: "PageSection",
  displayName: "Page Section",
  pluralDisplayName: "Page Sections",
  description: "A structural section of the kura-site public HTML page, each carrying a thesis-aligned purpose.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionId: str(),
    heading: str(),
    thesisAlignment: str(),
    renderOrder: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignAuditResult = defineObject({
  apiName: "DesignAuditResult",
  displayName: "Design Audit Result",
  pluralDisplayName: "Design Audit Results",
  description: "The output of the deterministic HIG/WCAG audit gate applied to a page artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aggregateScore: dbl(),
    gateStatus: str(),
    findingsCount: int(),
    auditedAt: ts(),
    converged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentSurface = defineObject({
  apiName: "DeploymentSurface",
  displayName: "Deployment Surface",
  pluralDisplayName: "Deployment Surfaces",
  description: "The Cloudflare Workers deployment target for the kura-site public surface, including hostname strategy rationale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    hostnameStrategy: str(),
    compatibilityDate: str(),
    isStaticOnly: bool(),
    contentionRisk: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRecord = defineObject({
  apiName: "BlueprintRecord",
  displayName: "Blueprint Record",
  pluralDisplayName: "Blueprint Records",
  description: "The itonami blueprint metadata that classifies and registers this artifact in the cloud-itonami registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicRev5Code: str(),
    domainTag: str(),
    registryCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceArtifact = defineObject({
  apiName: "SourceArtifact",
  displayName: "Source Artifact",
  pluralDisplayName: "Source Artifacts",
  description: "A source file in the repository that participates in the build or runtime of the kura-site surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    artifactRole: str(),
    languageTag: str(),
    isGenerated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClaimBelongsToSection = defineLink({
  apiName: "claimBelongsToSection",
  one: {
    object: objClaimRecord,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPageSection,
    metadata: {
      apiName: "section",
      displayName: "section",
      pluralDisplayName: "section",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSectionAuditedBy = defineLink({
  apiName: "sectionAuditedBy",
  one: {
    object: objPageSection,
    metadata: {
      apiName: "auditResults",
      displayName: "auditResults",
      pluralDisplayName: "auditResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignAuditResult,
    metadata: {
      apiName: "audit",
      displayName: "audit",
      pluralDisplayName: "audit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSectionRenderedBy = defineLink({
  apiName: "sectionRenderedBy",
  one: {
    object: objPageSection,
    metadata: {
      apiName: "sourceFiles",
      displayName: "sourceFiles",
      pluralDisplayName: "sourceFiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceArtifact,
    metadata: {
      apiName: "sourceFile",
      displayName: "sourceFile",
      pluralDisplayName: "sourceFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintClassifiesSurface = defineLink({
  apiName: "blueprintClassifiesSurface",
  one: {
    object: objBlueprintRecord,
    metadata: {
      apiName: "deployments",
      displayName: "deployments",
      pluralDisplayName: "deployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentSurface,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceArtifactDeployedTo = defineLink({
  apiName: "sourceArtifactDeployedTo",
  one: {
    object: objSourceArtifact,
    metadata: {
      apiName: "deployments",
      displayName: "deployments",
      pluralDisplayName: "deployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentSurface,
    metadata: {
      apiName: "deploymentRef5",
      displayName: "deploymentRef5",
      pluralDisplayName: "deploymentRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionClassifyClaimEpistemicStatus = defineCreateObjectAction({
  objectType: objClaimRecord,
  apiName: "classify-claim-epistemic-status",
  displayName: "Classify Claim Epistemic Status",
  description: "Sets the classification of a claim to 'measured' or 'modelled' and records the source method, enforcing the page's core thesis that every number is either measured or labelled as m",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimText: reqStr(),
    classification: reqStr(),
    sourceMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunDesignQualityAudit = defineCreateObjectAction({
  objectType: objDesignAuditResult,
  apiName: "run-design-quality-audit",
  displayName: "Run Design Quality Audit",
  description: "Executes the deterministic HIG/WCAG audit against a page artifact and records the aggregate score, findings, and gate status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aggregateScore: reqDbl(),
    gateStatus: reqStr(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBlueprintClassification = defineCreateObjectAction({
  objectType: objBlueprintRecord,
  apiName: "register-blueprint-classification",
  displayName: "Register Blueprint Classification",
  description: "Assigns or updates the ISIC Rev.5 classification and domain tag for a blueprint record, validated against the cloud-itonami registry catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    isicRev5Code: reqStr(),
    domainTag: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteSectionToRenderedPage = defineCreateObjectAction({
  objectType: objPageSection,
  apiName: "promote-section-to-rendered-page",
  displayName: "Promote Section to Rendered Page",
  description: "Marks a page section as approved for inclusion in the rendered public HTML output, requiring a passing design audit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectionId: reqStr(),
    heading: reqStr(),
    thesisAlignment: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagContentionRiskSurface = defineCreateObjectAction({
  objectType: objDeploymentSurface,
  apiName: "flag-contention-risk-surface",
  displayName: "Flag Contention Risk Surface",
  description: "Records whether a deployment surface carries hostname contention risk based on ADR-2607177500 and the current hostname strategy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    hostnameStrategy: reqStr(),
    compatibilityDate: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
