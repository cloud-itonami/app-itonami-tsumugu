import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PageComposition } from './PageComposition.js';
import type { PolicyGovernorDecision } from './PolicyGovernorDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace QualityGateResult {
  export type PropertyKeys =
    | 'canonFidelityScore'
    | 'compositeScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'narrativeCoherenceScore'
    | 'styleConsistencyScore'
    | 'tournamentRound'
    | 'updatedAt'
    | 'validationDigest'
    | 'verdict';

  export interface Links {
    readonly evaluatingResult: PageComposition.ObjectSet;
    readonly governedResults: $SingleLinkAccessor<PolicyGovernorDecision>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonFidelityScore'
     */
    readonly canonFidelityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompositeScore'
     */
    readonly compositeScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NarrativeCoherenceScore'
     */
    readonly narrativeCoherenceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StyleConsistencyScore'
     */
    readonly styleConsistencyScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TournamentRound'
     */
    readonly tournamentRound: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Verdict'
     */
    readonly verdict: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<QualityGateResult, QualityGateResult.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QualityGateResult.Props = keyof QualityGateResult.Props,
  > = $Osdk.Instance<QualityGateResult, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QualityGateResult.Props = keyof QualityGateResult.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QualityGateResult extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QualityGateResult';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QualityGateResult.ObjectSet;
    props: QualityGateResult.Props;
    linksType: QualityGateResult.Links;
    strictProps: QualityGateResult.StrictProps;
    requiredProps: 'entityId';
    apiName: 'QualityGateResult';
    description: 'The outcome of a co-scientist tournament evaluation for a page composition, including scores and pass/fail verdict.';
    displayName: 'Quality Gate Result';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      evaluatingResult: $ObjectMetadata.Link<PageComposition, true>;
      governedResults: $ObjectMetadata.Link<PolicyGovernorDecision, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonFidelityScore'
       */
      canonFidelityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompositeScore'
       */
      compositeScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NarrativeCoherenceScore'
       */
      narrativeCoherenceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StyleConsistencyScore'
       */
      styleConsistencyScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TournamentRound'
       */
      tournamentRound: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Verdict'
       */
      verdict: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.QualityGateResult';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const QualityGateResult = {
  type: 'object',
  apiName: 'QualityGateResult',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QualityGateResult',
  },
} satisfies QualityGateResult & { internalDoNotUseMetadata: { rid: string } } as QualityGateResult;
