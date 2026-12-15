import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyPressStation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    colorCertified: {
      displayName: 'ColorCertified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    lastCalibrationAt: {
      displayName: 'LastCalibrationAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operatingHours: {
      displayName: 'OperatingHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    pressType: {
      displayName: 'PressType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsFeedEnabled: {
      displayName: 'RoboticsFeedEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stationCode: {
      displayName: 'StationCode';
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
   * Records a new color-certification event for a press station, updating the certification flag and logging the calibration timestamp.
   */
  export interface Params {
    readonly colorCertified: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCalibrationAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operatingHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly pressType: ActionParam.PrimitiveType<'string'>;

    readonly roboticsFeedEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stationCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new color-certification event for a press station, updating the certification flag and logging the calibration timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyPressStation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyPressStation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new color-certification event for a press station, updating the certification flag and logging the calibration timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} colorCertified
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibrationAt]
 * @param {ActionParam.PrimitiveType<"integer">} [operatingHours]
 * @param {ActionParam.PrimitiveType<"string">} pressType
 * @param {ActionParam.PrimitiveType<"boolean">} [roboticsFeedEnabled]
 * @param {ActionParam.PrimitiveType<"string">} stationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyPressStation extends ActionDefinition<certifyPressStation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyPressStation';
    description: 'Records a new color-certification event for a press station, updating the certification flag and logging the calibration timestamp.';
    displayName: 'Certify Press Station';
    modifiedEntities: {
      PressStation: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyPressStation.ParamsDefinition;
    rid: 'ri.action.certify-press-station';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-press-station';

    signatures: certifyPressStation.Signatures;
  };
  apiName: 'certifyPressStation';
  type: 'action';
  unsanitizedApiName: 'certify-press-station';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyPressStation: certifyPressStation = {
  apiName: 'certifyPressStation',
  type: 'action',
  unsanitizedApiName: 'certify-press-station',
  osdkMetadata: $osdkMetadata,
};
