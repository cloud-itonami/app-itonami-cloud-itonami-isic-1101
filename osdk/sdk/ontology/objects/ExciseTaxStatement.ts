import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DistillationBatch } from './DistillationBatch.js';
import type { TaxMarkApplication } from './TaxMarkApplication.js';
import type { LabelApproval } from './LabelApproval.js';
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

export namespace ExciseTaxStatement {
  export type PropertyKeys =
    | 'ageStatementMonths'
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompliant'
    | 'proofAbvPercent'
    | 'signOffOperator'
    | 'signOffTimestamp'
    | 'statementId'
    | 'taxAmount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly labelApprovals: LabelApproval.ObjectSet;
    readonly parentBatch: $SingleLinkAccessor<DistillationBatch>;
    readonly taxMarks: TaxMarkApplication.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgeStatementMonths'
     */
    readonly ageStatementMonths: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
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
     *   display name: 'IsCompliant'
     */
    readonly isCompliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProofAbvPercent'
     */
    readonly proofAbvPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignOffOperator'
     */
    readonly signOffOperator: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignOffTimestamp'
     */
    readonly signOffTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatementId'
     */
    readonly statementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TaxAmount'
     */
    readonly taxAmount: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ExciseTaxStatement, ExciseTaxStatement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExciseTaxStatement.Props = keyof ExciseTaxStatement.Props,
  > = $Osdk.Instance<ExciseTaxStatement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExciseTaxStatement.Props = keyof ExciseTaxStatement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExciseTaxStatement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExciseTaxStatement';
  primaryKeyApiName: 'statementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExciseTaxStatement.ObjectSet;
    props: ExciseTaxStatement.Props;
    linksType: ExciseTaxStatement.Links;
    strictProps: ExciseTaxStatement.StrictProps;
    requiredProps: 'statementId';
    apiName: 'ExciseTaxStatement';
    description: 'Regulatory excise-tax filing for a distillation batch requiring human sign-off.';
    displayName: 'Excise Tax Statement';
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
      labelApprovals: $ObjectMetadata.Link<LabelApproval, true>;
      parentBatch: $ObjectMetadata.Link<DistillationBatch, false>;
      taxMarks: $ObjectMetadata.Link<TaxMarkApplication, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'statementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgeStatementMonths'
       */
      ageStatementMonths: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsCompliant'
       */
      isCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProofAbvPercent'
       */
      proofAbvPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignOffOperator'
       */
      signOffOperator: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignOffTimestamp'
       */
      signOffTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatementId'
       */
      statementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxAmount'
       */
      taxAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ExciseTaxStatement';
    status: 'ACTIVE';
    titleProperty: 'statementId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExciseTaxStatement = {
  type: 'object',
  apiName: 'ExciseTaxStatement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExciseTaxStatement',
  },
} satisfies ExciseTaxStatement & { internalDoNotUseMetadata: { rid: string } } as ExciseTaxStatement;
