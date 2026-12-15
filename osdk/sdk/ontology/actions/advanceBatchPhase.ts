import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceBatchPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchName: {
      displayName: 'BatchName';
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
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isGovernorApproved: {
      displayName: 'IsGovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productionDate: {
      displayName: 'ProductionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    spiritType: {
      displayName: 'SpiritType';
      multiplicity: false;
      nullable: false;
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
    volumeLiters: {
      displayName: 'VolumeLiters';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Advance a distillation batch to the next lifecycle phase, gated by the spirits-distilling-governor.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly batchName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGovernorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly spiritType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeLiters?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance a distillation batch to the next lifecycle phase, gated by the spirits-distilling-governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceBatchPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceBatchPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance a distillation batch to the next lifecycle phase, gated by the spirits-distilling-governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"string">} batchName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentPhase]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGovernorApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} productionDate
 * @param {ActionParam.PrimitiveType<"string">} spiritType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [volumeLiters]
 */
export interface advanceBatchPhase extends ActionDefinition<advanceBatchPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceBatchPhase';
    description: 'Advance a distillation batch to the next lifecycle phase, gated by the spirits-distilling-governor.';
    displayName: 'Advance Batch Phase';
    modifiedEntities: {
      DistillationBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceBatchPhase.ParamsDefinition;
    rid: 'ri.action.advance-batch-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-batch-phase';

    signatures: advanceBatchPhase.Signatures;
  };
  apiName: 'advanceBatchPhase';
  type: 'action';
  unsanitizedApiName: 'advance-batch-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceBatchPhase: advanceBatchPhase = {
  apiName: 'advanceBatchPhase',
  type: 'action',
  unsanitizedApiName: 'advance-batch-phase',
  osdkMetadata: $osdkMetadata,
};
