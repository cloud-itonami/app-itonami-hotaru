import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateCrystalGrowthDesign {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dopantProfile: {
      displayName: 'DopantProfile';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    growthMethod: {
      displayName: 'GrowthMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSimulationValidated: {
      displayName: 'IsSimulationValidated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetDislocationDensity: {
      displayName: 'TargetDislocationDensity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    thermalGradientKperCm: {
      displayName: 'ThermalGradientKperCm';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Marks a CrystalGrowthDesign as simulation-validated after running the wafer_fab_design state machine cell. Sets isSimulationValidated to true.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dopantProfile: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly growthMethod: ActionParam.PrimitiveType<'string'>;

    readonly isSimulationValidated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetDislocationDensity: ActionParam.PrimitiveType<'double'>;

    readonly thermalGradientKperCm?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a CrystalGrowthDesign as simulation-validated after running the wafer_fab_design state machine cell. Sets isSimulationValidated to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateCrystalGrowthDesign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateCrystalGrowthDesign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a CrystalGrowthDesign as simulation-validated after running the wafer_fab_design state machine cell. Sets isSimulationValidated to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dopantProfile
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} growthMethod
 * @param {ActionParam.PrimitiveType<"boolean">} [isSimulationValidated]
 * @param {ActionParam.PrimitiveType<"double">} targetDislocationDensity
 * @param {ActionParam.PrimitiveType<"double">} [thermalGradientKperCm]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateCrystalGrowthDesign extends ActionDefinition<validateCrystalGrowthDesign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateCrystalGrowthDesign';
    description: 'Marks a CrystalGrowthDesign as simulation-validated after running the wafer_fab_design state machine cell. Sets isSimulationValidated to true.';
    displayName: 'Validate Crystal Growth Design';
    modifiedEntities: {
      CrystalGrowthDesign: {
        created: true;
        modified: false;
      };
    };
    parameters: validateCrystalGrowthDesign.ParamsDefinition;
    rid: 'ri.action.validate-crystal-growth-design';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-crystal-growth-design';

    signatures: validateCrystalGrowthDesign.Signatures;
  };
  apiName: 'validateCrystalGrowthDesign';
  type: 'action';
  unsanitizedApiName: 'validate-crystal-growth-design';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateCrystalGrowthDesign: validateCrystalGrowthDesign = {
  apiName: 'validateCrystalGrowthDesign',
  type: 'action',
  unsanitizedApiName: 'validate-crystal-growth-design',
  osdkMetadata: $osdkMetadata,
};
