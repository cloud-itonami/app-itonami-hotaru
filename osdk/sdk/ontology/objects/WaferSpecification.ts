import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrystalGrowthDesign } from './CrystalGrowthDesign.js';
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

export namespace WaferSpecification {
  export type PropertyKeys =
    | 'createdAt'
    | 'crystalOrientation'
    | 'egressPermitted'
    | 'entityId'
    | 'epiReadyGrade'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEpiReady'
    | 'lotQuantity'
    | 'surfaceFinishRaNm'
    | 'updatedAt'
    | 'validationDigest'
    | 'waferDiameterMm';

  export interface Links {
    readonly design: $SingleLinkAccessor<CrystalGrowthDesign>;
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
     *   display name: 'CrystalOrientation'
     */
    readonly crystalOrientation: $PropType['string'] | undefined;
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
     *   display name: 'EpiReadyGrade'
     */
    readonly epiReadyGrade: $PropType['string'] | undefined;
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
     *   display name: 'IsEpiReady'
     */
    readonly isEpiReady: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotQuantity'
     */
    readonly lotQuantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurfaceFinishRaNm'
     */
    readonly surfaceFinishRaNm: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WaferDiameterMm'
     */
    readonly waferDiameterMm: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WaferSpecification, WaferSpecification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaferSpecification.Props = keyof WaferSpecification.Props,
  > = $Osdk.Instance<WaferSpecification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WaferSpecification.Props = keyof WaferSpecification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WaferSpecification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WaferSpecification';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WaferSpecification.ObjectSet;
    props: WaferSpecification.Props;
    linksType: WaferSpecification.Links;
    strictProps: WaferSpecification.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WaferSpecification';
    description: 'A specification artifact for an InP wafer lot including orientation, diameter, surface finish, and epitaxial readiness criteria.';
    displayName: 'Wafer Specification';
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
      design: $ObjectMetadata.Link<CrystalGrowthDesign, false>;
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
       *   display name: 'CrystalOrientation'
       */
      crystalOrientation: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EpiReadyGrade'
       */
      epiReadyGrade: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsEpiReady'
       */
      isEpiReady: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotQuantity'
       */
      lotQuantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurfaceFinishRaNm'
       */
      surfaceFinishRaNm: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WaferDiameterMm'
       */
      waferDiameterMm: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.WaferSpecification';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WaferSpecification = {
  type: 'object',
  apiName: 'WaferSpecification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WaferSpecification',
  },
} satisfies WaferSpecification & { internalDoNotUseMetadata: { rid: string } } as WaferSpecification;
