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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    overlapFindings: {
      displayName: 'OverlapFindings';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewCompletedAt: {
      displayName: 'ReviewCompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewerCount: {
      displayName: 'ReviewerCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    reviewScope: {
      displayName: 'ReviewScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siliconTrackReference: {
      displayName: 'SiliconTrackReference';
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
   * Sets isApproved to true and records the reviewCompletedAt timestamp, signifying governance sign-off for the review scope.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly overlapFindings: ActionParam.PrimitiveType<'string'>;

    readonly reviewCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewerCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly reviewScope: ActionParam.PrimitiveType<'string'>;

    readonly siliconTrackReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isApproved to true and records the reviewCompletedAt timestamp, signifying governance sign-off for the review scope.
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
 * Sets isApproved to true and records the reviewCompletedAt timestamp, signifying governance sign-off for the review scope.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} overlapFindings
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewCompletedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [reviewerCount]
 * @param {ActionParam.PrimitiveType<"string">} reviewScope
 * @param {ActionParam.PrimitiveType<"string">} siliconTrackReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveHotaruReview extends ActionDefinition<approveHotaruReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveHotaruReview';
    description: 'Sets isApproved to true and records the reviewCompletedAt timestamp, signifying governance sign-off for the review scope.';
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
