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

export namespace PrecursorSafetyAttestation {
  export type PropertyKeys =
    | 'attestationExpiry'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazardClass'
    | 'isAttestationCurrent'
    | 'ppeRequirementLevel'
    | 'precursorName'
    | 'storageTemperatureCelsius'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly stage: $SingleLinkAccessor<SubstrateProcessStage>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationExpiry'
     */
    readonly attestationExpiry: $PropType['timestamp'] | undefined;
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
     *   display name: 'HazardClass'
     */
    readonly hazardClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAttestationCurrent'
     */
    readonly isAttestationCurrent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PpeRequirementLevel'
     */
    readonly ppeRequirementLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrecursorName'
     */
    readonly precursorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageTemperatureCelsius'
     */
    readonly storageTemperatureCelsius: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PrecursorSafetyAttestation, PrecursorSafetyAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PrecursorSafetyAttestation.Props = keyof PrecursorSafetyAttestation.Props,
  > = $Osdk.Instance<PrecursorSafetyAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PrecursorSafetyAttestation.Props = keyof PrecursorSafetyAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PrecursorSafetyAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PrecursorSafetyAttestation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PrecursorSafetyAttestation.ObjectSet;
    props: PrecursorSafetyAttestation.Props;
    linksType: PrecursorSafetyAttestation.Links;
    strictProps: PrecursorSafetyAttestation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PrecursorSafetyAttestation';
    description: 'A safety attestation artifact for phosphorus and indium precursor handling, documenting hazard classification, PPE requirements, and storage conditions.';
    displayName: 'Precursor Safety Attestation';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationExpiry'
       */
      attestationExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'HazardClass'
       */
      hazardClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAttestationCurrent'
       */
      isAttestationCurrent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PpeRequirementLevel'
       */
      ppeRequirementLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrecursorName'
       */
      precursorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageTemperatureCelsius'
       */
      storageTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.PrecursorSafetyAttestation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PrecursorSafetyAttestation = {
  type: 'object',
  apiName: 'PrecursorSafetyAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PrecursorSafetyAttestation',
  },
} satisfies PrecursorSafetyAttestation & { internalDoNotUseMetadata: { rid: string } } as PrecursorSafetyAttestation;
