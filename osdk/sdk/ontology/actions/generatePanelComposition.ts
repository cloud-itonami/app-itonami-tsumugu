import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generatePanelComposition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artStyleToken: {
      displayName: 'ArtStyleToken';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dialogueText: {
      displayName: 'DialogueText';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDraft: {
      displayName: 'IsDraft';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    layoutDirective: {
      displayName: 'LayoutDirective';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    panelIndex: {
      displayName: 'PanelIndex';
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
  };

  /**
   * Invoke the kami-mangaka render pipeline to produce a new panel composition for a given page context.
   */
  export interface Params {
    readonly artStyleToken?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dialogueText: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDraft?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly layoutDirective: ActionParam.PrimitiveType<'string'>;

    readonly panelIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invoke the kami-mangaka render pipeline to produce a new panel composition for a given page context.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generatePanelComposition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generatePanelComposition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invoke the kami-mangaka render pipeline to produce a new panel composition for a given page context.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [artStyleToken]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dialogueText
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDraft]
 * @param {ActionParam.PrimitiveType<"string">} layoutDirective
 * @param {ActionParam.PrimitiveType<"integer">} panelIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generatePanelComposition extends ActionDefinition<generatePanelComposition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generatePanelComposition';
    description: 'Invoke the kami-mangaka render pipeline to produce a new panel composition for a given page context.';
    displayName: 'Generate Panel Composition';
    modifiedEntities: {
      PanelComposition: {
        created: true;
        modified: false;
      };
    };
    parameters: generatePanelComposition.ParamsDefinition;
    rid: 'ri.action.generate-panel-composition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-panel-composition';

    signatures: generatePanelComposition.Signatures;
  };
  apiName: 'generatePanelComposition';
  type: 'action';
  unsanitizedApiName: 'generate-panel-composition';
  osdkMetadata: typeof $osdkMetadata;
}

export const generatePanelComposition: generatePanelComposition = {
  apiName: 'generatePanelComposition',
  type: 'action',
  unsanitizedApiName: 'generate-panel-composition',
  osdkMetadata: $osdkMetadata,
};
