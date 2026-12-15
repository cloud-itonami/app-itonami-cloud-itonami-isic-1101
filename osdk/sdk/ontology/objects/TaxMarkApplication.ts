import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ExciseTaxStatement } from './ExciseTaxStatement.js';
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

export namespace TaxMarkApplication {
  export type PropertyKeys =
    | 'applicationDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isValid'
    | 'markCode'
    | 'markId'
    | 'regulatoryBody'
    | 'statementId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentStatement: $SingleLinkAccessor<ExciseTaxStatement>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicationDate'
     */
    readonly applicationDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsValid'
     */
    readonly isValid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarkCode'
     */
    readonly markCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarkId'
     */
    readonly markId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegulatoryBody'
     */
    readonly regulatoryBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatementId'
     */
    readonly statementId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TaxMarkApplication, TaxMarkApplication.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxMarkApplication.Props = keyof TaxMarkApplication.Props,
  > = $Osdk.Instance<TaxMarkApplication, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxMarkApplication.Props = keyof TaxMarkApplication.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaxMarkApplication extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaxMarkApplication';
  primaryKeyApiName: 'markId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaxMarkApplication.ObjectSet;
    props: TaxMarkApplication.Props;
    linksType: TaxMarkApplication.Links;
    strictProps: TaxMarkApplication.StrictProps;
    requiredProps: 'markId';
    apiName: 'TaxMarkApplication';
    description: 'Application of a regulatory tax mark to a batch for excise compliance.';
    displayName: 'Tax Mark Application';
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
      parentStatement: $ObjectMetadata.Link<ExciseTaxStatement, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'markId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicationDate'
       */
      applicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsValid'
       */
      isValid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarkCode'
       */
      markCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarkId'
       */
      markId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulatoryBody'
       */
      regulatoryBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatementId'
       */
      statementId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TaxMarkApplication';
    status: 'ACTIVE';
    titleProperty: 'markId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaxMarkApplication = {
  type: 'object',
  apiName: 'TaxMarkApplication',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'markId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaxMarkApplication',
  },
} satisfies TaxMarkApplication & { internalDoNotUseMetadata: { rid: string } } as TaxMarkApplication;
