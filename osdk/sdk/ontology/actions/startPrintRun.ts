import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startPrintRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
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
    inkCoveragePercent: {
      displayName: 'InkCoveragePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    runCode: {
      displayName: 'RunCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    substrateType: {
      displayName: 'SubstrateType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalSheets: {
      displayName: 'TotalSheets';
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
   * Initiates a new print run on a registered press station, validating color-profile assignment and robotics-feed readiness before commencing production.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inkCoveragePercent: ActionParam.PrimitiveType<'double'>;

    readonly runCode: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly substrateType: ActionParam.PrimitiveType<'string'>;

    readonly totalSheets?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new print run on a registered press station, validating color-profile assignment and robotics-feed readiness before commencing production.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startPrintRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startPrintRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new print run on a registered press station, validating color-profile assignment and robotics-feed readiness before commencing production.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} inkCoveragePercent
 * @param {ActionParam.PrimitiveType<"string">} runCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} substrateType
 * @param {ActionParam.PrimitiveType<"integer">} [totalSheets]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startPrintRun extends ActionDefinition<startPrintRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startPrintRun';
    description: 'Initiates a new print run on a registered press station, validating color-profile assignment and robotics-feed readiness before commencing production.';
    displayName: 'Start Print Run';
    modifiedEntities: {
      PrintRun: {
        created: true;
        modified: false;
      };
    };
    parameters: startPrintRun.ParamsDefinition;
    rid: 'ri.action.start-print-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-print-run';

    signatures: startPrintRun.Signatures;
  };
  apiName: 'startPrintRun';
  type: 'action';
  unsanitizedApiName: 'start-print-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const startPrintRun: startPrintRun = {
  apiName: 'startPrintRun',
  type: 'action',
  unsanitizedApiName: 'start-print-run',
  osdkMetadata: $osdkMetadata,
};
