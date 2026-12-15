import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrystalGrowthDesign } from './CrystalGrowthDesign.js';
import type { PrecursorSafetyAttestation } from './PrecursorSafetyAttestation.js';
import type { ProcessKnowledgeRecord } from './ProcessKnowledgeRecord.js';
import type { SilenHotaruReview } from './SilenHotaruReview.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SubstrateProcessStage {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceGate'
    | 'governanceStatus'
    | 'isPublicationReady'
    | 'lastReviewedAt'
    | 'maturityLevel'
    | 'stageName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestations: PrecursorSafetyAttestation.ObjectSet;
    readonly designs: CrystalGrowthDesign.ObjectSet;
    readonly knowledgeRecords: ProcessKnowledgeRecord.ObjectSet;
    readonly review: $SingleLinkAccessor<SilenHotaruReview>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceGate'
     */
    readonly governanceGate: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublicationReady'
     */
    readonly isPublicationReady: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReviewedAt'
     */
    readonly lastReviewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaturityLevel'
     */
    readonly maturityLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StageName'
     */
    readonly stageName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SubstrateProcessStage, SubstrateProcessStage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SubstrateProcessStage.Props = keyof SubstrateProcessStage.Props,
  > = $Osdk.Instance<SubstrateProcessStage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SubstrateProcessStage.Props = keyof SubstrateProcessStage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SubstrateProcessStage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SubstrateProcessStage';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SubstrateProcessStage.ObjectSet;
    props: SubstrateProcessStage.Props;
    linksType: SubstrateProcessStage.Links;
    strictProps: SubstrateProcessStage.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SubstrateProcessStage';
    description: 'A discrete stage in the InP substrate chain (synthesis, bulk-growth, wafering, surface-prep) with open-maturity classification and governance status.';
    displayName: 'Substrate Process Stage';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      attestations: $ObjectMetadata.Link<PrecursorSafetyAttestation, true>;
      designs: $ObjectMetadata.Link<CrystalGrowthDesign, true>;
      knowledgeRecords: $ObjectMetadata.Link<ProcessKnowledgeRecord, true>;
      review: $ObjectMetadata.Link<SilenHotaruReview, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceGate'
       */
      governanceGate: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublicationReady'
       */
      isPublicationReady: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReviewedAt'
       */
      lastReviewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaturityLevel'
       */
      maturityLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StageName'
       */
      stageName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SubstrateProcessStage';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SubstrateProcessStage = {
  type: 'object',
  apiName: 'SubstrateProcessStage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SubstrateProcessStage',
  },
} satisfies SubstrateProcessStage & { internalDoNotUseMetadata: { rid: string } } as SubstrateProcessStage;
