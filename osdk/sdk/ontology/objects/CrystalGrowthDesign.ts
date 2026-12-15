import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SubstrateProcessStage } from './SubstrateProcessStage.js';
import type { WaferSpecification } from './WaferSpecification.js';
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

export namespace CrystalGrowthDesign {
  export type PropertyKeys =
    | 'createdAt'
    | 'dopantProfile'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'growthMethod'
    | 'isSimulationValidated'
    | 'targetDislocationDensity'
    | 'thermalGradientKperCm'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly stage: $SingleLinkAccessor<SubstrateProcessStage>;
    readonly waferSpecs: WaferSpecification.ObjectSet;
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
     *   display name: 'DopantProfile'
     */
    readonly dopantProfile: $PropType['string'] | undefined;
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
     *   display name: 'GrowthMethod'
     */
    readonly growthMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSimulationValidated'
     */
    readonly isSimulationValidated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetDislocationDensity'
     */
    readonly targetDislocationDensity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThermalGradientKperCm'
     */
    readonly thermalGradientKperCm: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CrystalGrowthDesign, CrystalGrowthDesign.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrystalGrowthDesign.Props = keyof CrystalGrowthDesign.Props,
  > = $Osdk.Instance<CrystalGrowthDesign, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrystalGrowthDesign.Props = keyof CrystalGrowthDesign.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CrystalGrowthDesign extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CrystalGrowthDesign';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CrystalGrowthDesign.ObjectSet;
    props: CrystalGrowthDesign.Props;
    linksType: CrystalGrowthDesign.Links;
    strictProps: CrystalGrowthDesign.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CrystalGrowthDesign';
    description: 'A design artifact for single-crystal InP boule growth via LEC, VGF, or VB methods, capturing thermal gradients, dopant profiles, and dislocation density targets.';
    displayName: 'Crystal Growth Design';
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
      stage: $ObjectMetadata.Link<SubstrateProcessStage, false>;
      waferSpecs: $ObjectMetadata.Link<WaferSpecification, true>;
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
       *   display name: 'DopantProfile'
       */
      dopantProfile: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GrowthMethod'
       */
      growthMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSimulationValidated'
       */
      isSimulationValidated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetDislocationDensity'
       */
      targetDislocationDensity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThermalGradientKperCm'
       */
      thermalGradientKperCm: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.CrystalGrowthDesign';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CrystalGrowthDesign = {
  type: 'object',
  apiName: 'CrystalGrowthDesign',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CrystalGrowthDesign',
  },
} satisfies CrystalGrowthDesign & { internalDoNotUseMetadata: { rid: string } } as CrystalGrowthDesign;
