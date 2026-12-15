import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveLabel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalTimestamp: {
      displayName: 'ApprovalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    approverName: {
      displayName: 'ApproverName';
      multiplicity: false;
      nullable: false;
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
    isRejected: {
      displayName: 'IsRejected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    labelText: {
      displayName: 'LabelText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statementId: {
      displayName: 'StatementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Approve or reject a product label for a spirits batch.
   */
  export interface Params {
    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly approvalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly approverName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRejected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly labelText: ActionParam.PrimitiveType<'string'>;

    readonly statementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve or reject a product label for a spirits batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveLabel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveLabel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve or reject a product label for a spirits batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"timestamp">} approvalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} approverName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRejected]
 * @param {ActionParam.PrimitiveType<"string">} labelText
 * @param {ActionParam.PrimitiveType<"string">} [statementId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveLabel extends ActionDefinition<approveLabel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveLabel';
    description: 'Approve or reject a product label for a spirits batch.';
    displayName: 'Approve Label';
    modifiedEntities: {
      LabelApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: approveLabel.ParamsDefinition;
    rid: 'ri.action.approve-label';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-label';

    signatures: approveLabel.Signatures;
  };
  apiName: 'approveLabel';
  type: 'action';
  unsanitizedApiName: 'approve-label';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveLabel: approveLabel = {
  apiName: 'approveLabel',
  type: 'action',
  unsanitizedApiName: 'approve-label',
  osdkMetadata: $osdkMetadata,
};
