import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueFinishingOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bindingType: {
      displayName: 'BindingType';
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
    dueDate: {
      displayName: 'DueDate';
      multiplicity: false;
      nullable: true;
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
    orderCode: {
      displayName: 'OrderCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    trimSpec: {
      displayName: 'TrimSpec';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates a finishing/binding work order linked to one or more completed print runs, specifying binding type, trim spec, and due date.
   */
  export interface Params {
    readonly bindingType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dueDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderCode: ActionParam.PrimitiveType<'string'>;

    readonly quantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly trimSpec: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a finishing/binding work order linked to one or more completed print runs, specifying binding type, trim spec, and due date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueFinishingOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueFinishingOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a finishing/binding work order linked to one or more completed print runs, specifying binding type, trim spec, and due date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bindingType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dueDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} orderCode
 * @param {ActionParam.PrimitiveType<"integer">} [quantity]
 * @param {ActionParam.PrimitiveType<"string">} trimSpec
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueFinishingOrder extends ActionDefinition<issueFinishingOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueFinishingOrder';
    description: 'Creates a finishing/binding work order linked to one or more completed print runs, specifying binding type, trim spec, and due date.';
    displayName: 'Issue Finishing Order';
    modifiedEntities: {
      FinishingOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: issueFinishingOrder.ParamsDefinition;
    rid: 'ri.action.issue-finishing-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-finishing-order';

    signatures: issueFinishingOrder.Signatures;
  };
  apiName: 'issueFinishingOrder';
  type: 'action';
  unsanitizedApiName: 'issue-finishing-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueFinishingOrder: issueFinishingOrder = {
  apiName: 'issueFinishingOrder',
  type: 'action',
  unsanitizedApiName: 'issue-finishing-order',
  osdkMetadata: $osdkMetadata,
};
