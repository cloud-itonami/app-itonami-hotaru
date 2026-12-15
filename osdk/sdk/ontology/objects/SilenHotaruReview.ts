import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SubstrateProcessStage } from './SubstrateProcessStage.js';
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

export namespace SilenHotaruReview {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isApproved'
    | 'overlapFindings'
    | 'reviewCompletedAt'
    | 'reviewerCount'
    | 'reviewScope'
    | 'siliconTrackReference'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredStages: SubstrateProcessStage.ObjectSet;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OverlapFindings'
     */
    readonly overlapFindings: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewCompletedAt'
     */
    readonly reviewCompletedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewerCount'
     */
    readonly reviewerCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewScope'
     */
    readonly reviewScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiliconTrackReference'
     */
    readonly siliconTrackReference: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SilenHotaruReview, SilenHotaruReview.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SilenHotaruReview.Props = keyof SilenHotaruReview.Props,
  > = $Osdk.Instance<SilenHotaruReview, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SilenHotaruReview.Props = keyof SilenHotaruReview.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SilenHotaruReview extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SilenHotaruReview';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SilenHotaruReview.ObjectSet;
    props: SilenHotaruReview.Props;
    linksType: SilenHotaruReview.Links;
    strictProps: SilenHotaruReview.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SilenHotaruReview';
    description: 'A governance review artifact cross-referencing Hotaru III-V substrate knowledge against the Iwakura/Fuigo indirect-transition silicon track (ADR-2605242500) for coherence and non-d';
    displayName: 'Silicon-Hotaru Review';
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
      coveredStages: $ObjectMetadata.Link<SubstrateProcessStage, true>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OverlapFindings'
       */
      overlapFindings: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewCompletedAt'
       */
      reviewCompletedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewerCount'
       */
      reviewerCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewScope'
       */
      reviewScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiliconTrackReference'
       */
      siliconTrackReference: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SilenHotaruReview';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SilenHotaruReview = {
  type: 'object',
  apiName: 'SilenHotaruReview',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SilenHotaruReview',
  },
} satisfies SilenHotaruReview & { internalDoNotUseMetadata: { rid: string } } as SilenHotaruReview;
