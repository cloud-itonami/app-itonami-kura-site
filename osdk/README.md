<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kura-site — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-site-v1`
- **Display Name**: Kura Site Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kuraSiteOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kuraSiteOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BlueprintRecord` (PK: `entityId`) — A registered blueprint classification entry in the itonami-lib registry, binding ISIC Rev.5 codes to domain artifacts.
- `ClaimRecord` (PK: `entityId`) — An epistemic claim about the storage network, classified as measured or modelled, with contention risk tracking.
- `DesignAuditResult` (PK: `entityId`) — Output of the deterministic HIG/WCAG design quality audit gate for a rendered page.
- `PageSection` (PK: `entityId`) — A logical section of the kura public site page, such as What we measured or What this is not.
- `SourceArtifact` (PK: `entityId`) — A source file in the repository tracked as an ontology-governed artifact, such as blueprint.edn or wrangler.jsonc.
- `DeploymentSurface` (PK: `entityId`) — A deployment target surface, such as a workers.dev URL or custom domain, with contention cost tracking.
