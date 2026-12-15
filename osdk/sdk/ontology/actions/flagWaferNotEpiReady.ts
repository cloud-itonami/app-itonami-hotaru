import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagWaferNotEpiReady {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crystalOrientation: {
      displayName: 'CrystalOrientation';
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
    epiReadyGrade: {
      displayName: 'EpiReadyGrade';
      multiplicity: false;
      nullable: true;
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
    isEpiReady: {
      displayName: 'IsEpiReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lotQuantity: {
      displayName: 'LotQuantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    surfaceFinishRaNm: {
      displayName: 'SurfaceFinishRaNm';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    waferDiameterMm: {
      displayName: 'WaferDiameterMm';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Sets isEpiReady to false and records a surface finish deviation, triggering re-inspection workflow through the commons_readiness state machine.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crystalOrientation: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly epiReadyGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEpiReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotQuantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly surfaceFinishRaNm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waferDiameterMm: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isEpiReady to false and records a surface finish deviation, triggering re-inspection workflow through the commons_readiness state machine.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagWaferNotEpiReady.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagWaferNotEpiReady.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isEpiReady to false and records a surface finish deviation, triggering re-inspection workflow through the commons_readiness state machine.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crystalOrientation
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [epiReadyGrade]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEpiReady]
 * @param {ActionParam.PrimitiveType<"integer">} [lotQuantity]
 * @param {ActionParam.PrimitiveType<"double">} surfaceFinishRaNm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} waferDiameterMm
 */
export interface flagWaferNotEpiReady extends ActionDefinition<flagWaferNotEpiReady.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagWaferNotEpiReady';
    description: 'Sets isEpiReady to false and records a surface finish deviation, triggering re-inspection workflow through the commons_readiness state machine.';
    displayName: 'Flag Wafer Not Epi-Ready';
    modifiedEntities: {
      WaferSpecification: {
        created: true;
        modified: false;
      };
    };
    parameters: flagWaferNotEpiReady.ParamsDefinition;
    rid: 'ri.action.flag-wafer-not-epi-ready';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-wafer-not-epi-ready';

    signatures: flagWaferNotEpiReady.Signatures;
  };
  apiName: 'flagWaferNotEpiReady';
  type: 'action';
  unsanitizedApiName: 'flag-wafer-not-epi-ready';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagWaferNotEpiReady: flagWaferNotEpiReady = {
  apiName: 'flagWaferNotEpiReady',
  type: 'action',
  unsanitizedApiName: 'flag-wafer-not-epi-ready',
  osdkMetadata: $osdkMetadata,
};
