import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { QualityCheckRecord } from './QualityCheckRecord.js';
import type { ExciseTaxStatement } from './ExciseTaxStatement.js';
import type { ShipmentRecord } from './ShipmentRecord.js';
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

export namespace DistillationBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'batchName'
    | 'createdAt'
    | 'currentPhase'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isGovernorApproved'
    | 'productionDate'
    | 'spiritType'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeLiters';

  export interface Links {
    readonly exciseStatements: ExciseTaxStatement.ObjectSet;
    readonly qualityCheckRecords: QualityCheckRecord.ObjectSet;
    readonly shipments: ShipmentRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BatchName'
     */
    readonly batchName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPhase'
     */
    readonly currentPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IsGovernorApproved'
     */
    readonly isGovernorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionDate'
     */
    readonly productionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpiritType'
     */
    readonly spiritType: $PropType['string'] | undefined;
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
     *   display name: 'VolumeLiters'
     */
    readonly volumeLiters: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DistillationBatch, DistillationBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DistillationBatch.Props = keyof DistillationBatch.Props,
  > = $Osdk.Instance<DistillationBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DistillationBatch.Props = keyof DistillationBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DistillationBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DistillationBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DistillationBatch.ObjectSet;
    props: DistillationBatch.Props;
    linksType: DistillationBatch.Links;
    strictProps: DistillationBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'DistillationBatch';
    description: 'A single production batch of spirits tracked through the full lifecycle from receipt to shipment.';
    displayName: 'Distillation Batch';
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
      exciseStatements: $ObjectMetadata.Link<ExciseTaxStatement, true>;
      qualityCheckRecords: $ObjectMetadata.Link<QualityCheckRecord, true>;
      shipments: $ObjectMetadata.Link<ShipmentRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchName'
       */
      batchName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPhase'
       */
      currentPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsGovernorApproved'
       */
      isGovernorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionDate'
       */
      productionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpiritType'
       */
      spiritType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VolumeLiters'
       */
      volumeLiters: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.DistillationBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const DistillationBatch = {
  type: 'object',
  apiName: 'DistillationBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DistillationBatch',
  },
} satisfies DistillationBatch & { internalDoNotUseMetadata: { rid: string } } as DistillationBatch;
