import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishKnowledgeRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isPeerReviewed: {
      displayName: 'IsPeerReviewed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    knowledgeCategory: {
      displayName: 'KnowledgeCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processParameters: {
      displayName: 'ProcessParameters';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationStatus: {
      displayName: 'PublicationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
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
   * Transitions a ProcessKnowledgeRecord from reviewed status to published, making it available in the open commons. Requires peer review boolean to be true.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPeerReviewed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly knowledgeCategory: ActionParam.PrimitiveType<'string'>;

    readonly processParameters: ActionParam.PrimitiveType<'string'>;

    readonly publicationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a ProcessKnowledgeRecord from reviewed status to published, making it available in the open commons. Requires peer review boolean to be true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishKnowledgeRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishKnowledgeRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a ProcessKnowledgeRecord from reviewed status to published, making it available in the open commons. Requires peer review boolean to be true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPeerReviewed]
 * @param {ActionParam.PrimitiveType<"string">} knowledgeCategory
 * @param {ActionParam.PrimitiveType<"string">} processParameters
 * @param {ActionParam.PrimitiveType<"string">} [publicationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishKnowledgeRecord extends ActionDefinition<publishKnowledgeRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishKnowledgeRecord';
    description: 'Transitions a ProcessKnowledgeRecord from reviewed status to published, making it available in the open commons. Requires peer review boolean to be true.';
    displayName: 'Publish Knowledge Record';
    modifiedEntities: {
      ProcessKnowledgeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishKnowledgeRecord.ParamsDefinition;
    rid: 'ri.action.publish-knowledge-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-knowledge-record';

    signatures: publishKnowledgeRecord.Signatures;
  };
  apiName: 'publishKnowledgeRecord';
  type: 'action';
  unsanitizedApiName: 'publish-knowledge-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishKnowledgeRecord: publishKnowledgeRecord = {
  apiName: 'publishKnowledgeRecord',
  type: 'action',
  unsanitizedApiName: 'publish-knowledge-record',
  osdkMetadata: $osdkMetadata,
};
