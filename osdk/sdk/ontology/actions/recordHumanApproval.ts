import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHumanApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalNotes: {
      displayName: 'ApprovalNotes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    approverIdentity: {
      displayName: 'ApproverIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isFinalApproval: {
      displayName: 'IsFinalApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Log a human editor's approval of a policy-governed page composition, optionally with editorial notes.
   */
  export interface Params {
    readonly approvalNotes: ActionParam.PrimitiveType<'string'>;

    readonly approvedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly approverIdentity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a human editor's approval of a policy-governed page composition, optionally with editorial notes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHumanApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHumanApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a human editor's approval of a policy-governed page composition, optionally with editorial notes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalNotes
 * @param {ActionParam.PrimitiveType<"timestamp">} approvedAt
 * @param {ActionParam.PrimitiveType<"string">} approverIdentity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalApproval]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHumanApproval extends ActionDefinition<recordHumanApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHumanApproval';
    description: "Log a human editor's approval of a policy-governed page composition, optionally with editorial notes.";
    displayName: 'Record Human Approval';
    modifiedEntities: {
      HumanApprovalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHumanApproval.ParamsDefinition;
    rid: 'ri.action.record-human-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-human-approval';

    signatures: recordHumanApproval.Signatures;
  };
  apiName: 'recordHumanApproval';
  type: 'action';
  unsanitizedApiName: 'record-human-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHumanApproval: recordHumanApproval = {
  apiName: 'recordHumanApproval',
  type: 'action',
  unsanitizedApiName: 'record-human-approval',
  osdkMetadata: $osdkMetadata,
};
