import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signOffExciseStatement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ageStatementMonths: {
      displayName: 'AgeStatementMonths';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proofAbvPercent: {
      displayName: 'ProofAbvPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    signOffOperator: {
      displayName: 'SignOffOperator';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signOffTimestamp: {
      displayName: 'SignOffTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    statementId: {
      displayName: 'StatementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxAmount: {
      displayName: 'TaxAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Plant operator signs off on an excise tax statement for regulatory compliance.
   */
  export interface Params {
    readonly ageStatementMonths: ActionParam.PrimitiveType<'integer'>;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proofAbvPercent: ActionParam.PrimitiveType<'double'>;

    readonly signOffOperator?: ActionParam.PrimitiveType<'string'> | null;

    readonly signOffTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly statementId: ActionParam.PrimitiveType<'string'>;

    readonly taxAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Plant operator signs off on an excise tax statement for regulatory compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signOffExciseStatement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signOffExciseStatement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Plant operator signs off on an excise tax statement for regulatory compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} ageStatementMonths
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"double">} proofAbvPercent
 * @param {ActionParam.PrimitiveType<"string">} [signOffOperator]
 * @param {ActionParam.PrimitiveType<"timestamp">} [signOffTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} statementId
 * @param {ActionParam.PrimitiveType<"double">} taxAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signOffExciseStatement extends ActionDefinition<signOffExciseStatement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signOffExciseStatement';
    description: 'Plant operator signs off on an excise tax statement for regulatory compliance.';
    displayName: 'Sign Off Excise Statement';
    modifiedEntities: {
      ExciseTaxStatement: {
        created: true;
        modified: false;
      };
    };
    parameters: signOffExciseStatement.ParamsDefinition;
    rid: 'ri.action.sign-off-excise-statement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-off-excise-statement';

    signatures: signOffExciseStatement.Signatures;
  };
  apiName: 'signOffExciseStatement';
  type: 'action';
  unsanitizedApiName: 'sign-off-excise-statement';
  osdkMetadata: typeof $osdkMetadata;
}

export const signOffExciseStatement: signOffExciseStatement = {
  apiName: 'signOffExciseStatement',
  type: 'action',
  unsanitizedApiName: 'sign-off-excise-statement',
  osdkMetadata: $osdkMetadata,
};
