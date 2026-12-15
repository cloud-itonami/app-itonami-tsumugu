import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runQualityGateTournament {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonFidelityScore: {
      displayName: 'CanonFidelityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    compositeScore: {
      displayName: 'CompositeScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    narrativeCoherenceScore: {
      displayName: 'NarrativeCoherenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    styleConsistencyScore: {
      displayName: 'StyleConsistencyScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    tournamentRound: {
      displayName: 'TournamentRound';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verdict: {
      displayName: 'Verdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Submit a page composition to the co-scientist tournament for canon fidelity, style consistency, and narrative coherence evaluation.
   */
  export interface Params {
    readonly canonFidelityScore: ActionParam.PrimitiveType<'double'>;

    readonly compositeScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly narrativeCoherenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly styleConsistencyScore: ActionParam.PrimitiveType<'double'>;

    readonly tournamentRound: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdict?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a page composition to the co-scientist tournament for canon fidelity, style consistency, and narrative coherence evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runQualityGateTournament.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runQualityGateTournament.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a page composition to the co-scientist tournament for canon fidelity, style consistency, and narrative coherence evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} canonFidelityScore
 * @param {ActionParam.PrimitiveType<"double">} [compositeScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [narrativeCoherenceScore]
 * @param {ActionParam.PrimitiveType<"double">} styleConsistencyScore
 * @param {ActionParam.PrimitiveType<"integer">} tournamentRound
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verdict]
 */
export interface runQualityGateTournament extends ActionDefinition<runQualityGateTournament.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runQualityGateTournament';
    description: 'Submit a page composition to the co-scientist tournament for canon fidelity, style consistency, and narrative coherence evaluation.';
    displayName: 'Run Quality Gate Tournament';
    modifiedEntities: {
      QualityGateResult: {
        created: true;
        modified: false;
      };
    };
    parameters: runQualityGateTournament.ParamsDefinition;
    rid: 'ri.action.run-quality-gate-tournament';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-quality-gate-tournament';

    signatures: runQualityGateTournament.Signatures;
  };
  apiName: 'runQualityGateTournament';
  type: 'action';
  unsanitizedApiName: 'run-quality-gate-tournament';
  osdkMetadata: typeof $osdkMetadata;
}

export const runQualityGateTournament: runQualityGateTournament = {
  apiName: 'runQualityGateTournament',
  type: 'action',
  unsanitizedApiName: 'run-quality-gate-tournament',
  osdkMetadata: $osdkMetadata,
};
