import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewSafetyAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationExpiry: {
      displayName: 'AttestationExpiry';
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
    hazardClass: {
      displayName: 'HazardClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAttestationCurrent: {
      displayName: 'IsAttestationCurrent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ppeRequirementLevel: {
      displayName: 'PpeRequirementLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    precursorName: {
      displayName: 'PrecursorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storageTemperatureCelsius: {
      displayName: 'StorageTemperatureCelsius';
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
  };

  /**
   * Extends the attestationExpiry timestamp by one year and sets isAttestationCurrent to true, following the precursor_safety state machine cell.
   */
  export interface Params {
    readonly attestationExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardClass: ActionParam.PrimitiveType<'string'>;

    readonly isAttestationCurrent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ppeRequirementLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly precursorName: ActionParam.PrimitiveType<'string'>;

    readonly storageTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extends the attestationExpiry timestamp by one year and sets isAttestationCurrent to true, following the precursor_safety state machine cell.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewSafetyAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewSafetyAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Extends the attestationExpiry timestamp by one year and sets isAttestationCurrent to true, following the precursor_safety state machine cell.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestationExpiry]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardClass
 * @param {ActionParam.PrimitiveType<"boolean">} [isAttestationCurrent]
 * @param {ActionParam.PrimitiveType<"string">} [ppeRequirementLevel]
 * @param {ActionParam.PrimitiveType<"string">} precursorName
 * @param {ActionParam.PrimitiveType<"double">} storageTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewSafetyAttestation extends ActionDefinition<renewSafetyAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewSafetyAttestation';
    description: 'Extends the attestationExpiry timestamp by one year and sets isAttestationCurrent to true, following the precursor_safety state machine cell.';
    displayName: 'Renew Safety Attestation';
    modifiedEntities: {
      PrecursorSafetyAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: renewSafetyAttestation.ParamsDefinition;
    rid: 'ri.action.renew-safety-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-safety-attestation';

    signatures: renewSafetyAttestation.Signatures;
  };
  apiName: 'renewSafetyAttestation';
  type: 'action';
  unsanitizedApiName: 'renew-safety-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewSafetyAttestation: renewSafetyAttestation = {
  apiName: 'renewSafetyAttestation',
  type: 'action',
  unsanitizedApiName: 'renew-safety-attestation',
  osdkMetadata: $osdkMetadata,
};
