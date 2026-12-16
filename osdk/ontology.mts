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

export const objPanelComposition = defineObject({
  apiName: "PanelComposition",
  displayName: "Panel Composition",
  pluralDisplayName: "Panel Compositions",
  description: "A single manga panel composition generated by the kami-mangaka render pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    panelIndex: int(),
    renderPrompt: str(),
    styleConsistencyScore: dbl(),
    isCommitted: bool(),
    generatedAt: ts(),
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

export const objPageComposition = defineObject({
  apiName: "PageComposition",
  displayName: "Page Composition",
  pluralDisplayName: "Page Compositions",
  description: "A full manga page assembled from multiple panel compositions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chapterTitle: str(),
    pageLayout: str(),
    totalPanels: int(),
    isCommitted: bool(),
    assembledAt: ts(),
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

export const objQualityGateResult = defineObject({
  apiName: "QualityGateResult",
  displayName: "Quality Gate Result",
  pluralDisplayName: "Quality Gate Results",
  description: "Result of a co-scientist quality-gate tournament evaluating a composition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tournamentRound: int(),
    passScore: dbl(),
    canonFidelityScore: dbl(),
    passed: bool(),
    evaluatedAt: ts(),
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

export const objPolicyGovernorDecision = defineObject({
  apiName: "PolicyGovernorDecision",
  displayName: "Policy Governor Decision",
  pluralDisplayName: "Policy Governor Decisions",
  description: "An independent policy-governor decision on whether a composition may proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionVerdict: str(),
    policyRationale: str(),
    decidedAt: ts(),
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

export const objHumanApprovalRecord = defineObject({
  apiName: "HumanApprovalRecord",
  displayName: "Human Approval Record",
  pluralDisplayName: "Human Approval Records",
  description: "A record of human approval for a composition after policy governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approverIdentity: str(),
    approvalVerdict: str(),
    approvalNotes: str(),
    approvedAt: ts(),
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

export const objCommitLedgerEntry = defineObject({
  apiName: "CommitLedgerEntry",
  displayName: "Commit Ledger Entry",
  pluralDisplayName: "Commit Ledger Entrys",
  description: "An append-only ledger entry recording a committed manga artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commitSequence: int(),
    contentDigest: str(),
    isImmutable: bool(),
    committedAt: ts(),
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

export const linkPageContainsPanel = defineLink({
  apiName: "pageContainsPanel",
  one: {
    object: objPageComposition,
    metadata: {
      apiName: "parentPage",
      displayName: "parentPage",
      pluralDisplayName: "parentPage",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPanelComposition,
    metadata: {
      apiName: "childPanels",
      displayName: "childPanels",
      pluralDisplayName: "childPanels",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPanelEvaluatedByGate = defineLink({
  apiName: "panelEvaluatedByGate",
  one: {
    object: objPanelComposition,
    metadata: {
      apiName: "evaluatedPanel",
      displayName: "evaluatedPanel",
      pluralDisplayName: "evaluatedPanel",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityGateResult,
    metadata: {
      apiName: "gateResults",
      displayName: "gateResults",
      pluralDisplayName: "gateResults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateResultGovernedByPolicy = defineLink({
  apiName: "gateResultGovernedByPolicy",
  one: {
    object: objQualityGateResult,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyGovernorDecision,
    metadata: {
      apiName: "evaluatedResults",
      displayName: "evaluatedResults",
      pluralDisplayName: "evaluatedResults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyDecisionApprovedByHuman = defineLink({
  apiName: "policyDecisionApprovedByHuman",
  one: {
    object: objPolicyGovernorDecision,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHumanApprovalRecord,
    metadata: {
      apiName: "approvalRecords",
      displayName: "approvalRecords",
      pluralDisplayName: "approvalRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApprovalCommitLedgerEntry = defineLink({
  apiName: "approvalCommitLedgerEntry",
  one: {
    object: objHumanApprovalRecord,
    metadata: {
      apiName: "approvingRecord",
      displayName: "approvingRecord",
      pluralDisplayName: "approvingRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tsumuguMangaPublishingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tsumuguMangaPublishingGovernedRecords",
      displayName: "tsumuguMangaPublishingGovernedRecords",
      pluralDisplayName: "tsumuguMangaPublishingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPanelComposition,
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
  apiName: "tsumuguMangaPublishingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tsumuguMangaPublishingDomainItems",
      displayName: "tsumuguMangaPublishingDomainItems",
      pluralDisplayName: "tsumuguMangaPublishingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPanelComposition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionGeneratePanelComposition = defineCreateObjectAction({
  objectType: objPanelComposition,
  apiName: "generate-panel-composition",
  displayName: "Generate Panel Composition",
  description: "Creates a new panel composition via the kami-mangaka render pipeline for a given page.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    panelIndex: reqInt(),
    renderPrompt: reqStr(),
    styleConsistencyScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssemblePageComposition = defineCreateObjectAction({
  objectType: objPageComposition,
  apiName: "assemble-page-composition",
  displayName: "Assemble Page Composition",
  description: "Assembles multiple panel compositions into a complete manga page.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterTitle: reqStr(),
    pageLayout: reqStr(),
    totalPanels: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunQualityGateTournament = defineCreateObjectAction({
  objectType: objQualityGateResult,
  apiName: "run-quality-gate-tournament",
  displayName: "Run Quality Gate Tournament",
  description: "Initiates a co-scientist tournament to evaluate panel compositions for canon fidelity and style consistency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tournamentRound: reqInt(),
    passScore: reqDbl(),
    canonFidelityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderPolicyGovernorDecision = defineCreateObjectAction({
  objectType: objPolicyGovernorDecision,
  apiName: "render-policy-governor-decision",
  displayName: "Render Policy Governor Decision",
  description: "Produces an independent policy-governor decision on whether a quality-gated composition may proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionVerdict: reqStr(),
    policyRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHumanApproval = defineCreateObjectAction({
  objectType: objHumanApprovalRecord,
  apiName: "record-human-approval",
  displayName: "Record Human Approval",
  description: "Records a human approver's verdict on a policy-governed composition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approverIdentity: reqStr(),
    approvalVerdict: reqStr(),
    approvalNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendCommitLedgerEntry = defineCreateObjectAction({
  objectType: objCommitLedgerEntry,
  apiName: "append-commit-ledger-entry",
  displayName: "Append Commit Ledger Entry",
  description: "Appends an immutable entry to the append-only commit ledger after full governance clearance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commitSequence: reqInt(),
    contentDigest: reqStr(),
    isImmutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
