export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsumugu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsumugu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsumugumangapublishing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsumugu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsumugu Manga Publishing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Tsumugu manga-publishing actor: panel/page composition generation, co-scientist quality-gate tournaments, policy-governor decisions, human approval, and append-only commit le" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tsumuguMangaPublishingToRepositoryAnchor",
    "fromObject": "PanelComposition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tsumuguMangaPublishingToCanonicalParent",
    "fromObject": "PanelComposition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/tsumugu-manga-publishing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PanelComposition": "entityId",
  "PageComposition": "entityId",
  "QualityGateResult": "entityId",
  "PolicyGovernorDecision": "entityId",
  "HumanApprovalRecord": "entityId",
  "CommitLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-panel-composition": {
    "objectType": "PanelComposition",
    "primaryKey": "entityId"
  },
  "assemble-page-composition": {
    "objectType": "PageComposition",
    "primaryKey": "entityId"
  },
  "run-quality-gate-tournament": {
    "objectType": "QualityGateResult",
    "primaryKey": "entityId"
  },
  "render-policy-governor-decision": {
    "objectType": "PolicyGovernorDecision",
    "primaryKey": "entityId"
  },
  "record-human-approval": {
    "objectType": "HumanApprovalRecord",
    "primaryKey": "entityId"
  },
  "append-commit-ledger-entry": {
    "objectType": "CommitLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
