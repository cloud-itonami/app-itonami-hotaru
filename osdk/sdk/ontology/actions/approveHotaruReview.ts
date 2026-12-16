import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveHotaruReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    manufacturingProhibited: {
      displayName: 'ManufacturingProhibited';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewDigest: {
      displayName: 'ReviewDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewerActorDid: {
      displayName: 'ReviewerActorDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewTimestamp: {
      displayName: 'ReviewTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Approve a governance review record, confirming compliance with ADR-2605265500 §2 constraints.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manufacturingProhibited?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewerActorDid: ActionParam.PrimitiveType<'string'>;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a governance review record, confirming compliance with ADR-2605265500 §2 constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveHotaruReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveHotaruReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a governance review record, confirming compliance with ADR-2605265500 §2 constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [manufacturingProhibited]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [reviewDigest]
 * @param {ActionParam.PrimitiveType<"string">} reviewerActorDid
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveHotaruReview extends ActionDefinition<approveHotaruReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveHotaruReview';
    description: 'Approve a governance review record, confirming compliance with ADR-2605265500 §2 constraints.';
    displayName: 'Approve Hotaru Review';
    modifiedEntities: {
      SilenHotaruReview: {
        created: true;
        modified: false;
      };
    };
    parameters: approveHotaruReview.ParamsDefinition;
    rid: 'ri.action.approve-hotaru-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-hotaru-review';

    signatures: approveHotaruReview.Signatures;
  };
  apiName: 'approveHotaruReview';
  type: 'action';
  unsanitizedApiName: 'approve-hotaru-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveHotaruReview: approveHotaruReview = {
  apiName: 'approveHotaruReview',
  type: 'action',
  unsanitizedApiName: 'approve-hotaru-review',
  osdkMetadata: $osdkMetadata,
};
