import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendCommitLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    atProtoUri: {
      displayName: 'AtProtoUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cid: {
      displayName: 'Cid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    committedAt: {
      displayName: 'CommittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isRelayPublished: {
      displayName: 'IsRelayPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ledgerIndex: {
      displayName: 'LedgerIndex';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Record a fully approved page composition as a new append-only entry in the commit ledger and publish to the AT Protocol PDS.
   */
  export interface Params {
    readonly atProtoUri: ActionParam.PrimitiveType<'string'>;

    readonly cid: ActionParam.PrimitiveType<'string'>;

    readonly committedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRelayPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ledgerIndex?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a fully approved page composition as a new append-only entry in the commit ledger and publish to the AT Protocol PDS.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendCommitLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendCommitLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a fully approved page composition as a new append-only entry in the commit ledger and publish to the AT Protocol PDS.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} atProtoUri
 * @param {ActionParam.PrimitiveType<"string">} cid
 * @param {ActionParam.PrimitiveType<"timestamp">} committedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRelayPublished]
 * @param {ActionParam.PrimitiveType<"integer">} [ledgerIndex]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendCommitLedgerEntry extends ActionDefinition<appendCommitLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendCommitLedgerEntry';
    description: 'Record a fully approved page composition as a new append-only entry in the commit ledger and publish to the AT Protocol PDS.';
    displayName: 'Append Commit Ledger Entry';
    modifiedEntities: {
      CommitLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendCommitLedgerEntry.ParamsDefinition;
    rid: 'ri.action.append-commit-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-commit-ledger-entry';

    signatures: appendCommitLedgerEntry.Signatures;
  };
  apiName: 'appendCommitLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'append-commit-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendCommitLedgerEntry: appendCommitLedgerEntry = {
  apiName: 'appendCommitLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'append-commit-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
