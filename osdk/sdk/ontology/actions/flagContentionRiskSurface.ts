import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagContentionRiskSurface {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compatibilityDate: {
      displayName: 'CompatibilityDate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentionRisk: {
      displayName: 'ContentionRisk';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hostnameStrategy: {
      displayName: 'HostnameStrategy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isStaticOnly: {
      displayName: 'IsStaticOnly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records whether a deployment surface carries hostname contention risk based on ADR-2607177500 and the current hostname strategy.
   */
  export interface Params {
    readonly compatibilityDate: ActionParam.PrimitiveType<'string'>;

    readonly contentionRisk?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostnameStrategy: ActionParam.PrimitiveType<'string'>;

    readonly isStaticOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records whether a deployment surface carries hostname contention risk based on ADR-2607177500 and the current hostname strategy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagContentionRiskSurface.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagContentionRiskSurface.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records whether a deployment surface carries hostname contention risk based on ADR-2607177500 and the current hostname strategy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} compatibilityDate
 * @param {ActionParam.PrimitiveType<"boolean">} [contentionRisk]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hostnameStrategy
 * @param {ActionParam.PrimitiveType<"boolean">} [isStaticOnly]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface flagContentionRiskSurface extends ActionDefinition<flagContentionRiskSurface.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagContentionRiskSurface';
    description: 'Records whether a deployment surface carries hostname contention risk based on ADR-2607177500 and the current hostname strategy.';
    displayName: 'Flag Contention Risk Surface';
    modifiedEntities: {
      DeploymentSurface: {
        created: true;
        modified: false;
      };
    };
    parameters: flagContentionRiskSurface.ParamsDefinition;
    rid: 'ri.action.flag-contention-risk-surface';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-contention-risk-surface';

    signatures: flagContentionRiskSurface.Signatures;
  };
  apiName: 'flagContentionRiskSurface';
  type: 'action';
  unsanitizedApiName: 'flag-contention-risk-surface';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagContentionRiskSurface: flagContentionRiskSurface = {
  apiName: 'flagContentionRiskSurface',
  type: 'action',
  unsanitizedApiName: 'flag-contention-risk-surface',
  osdkMetadata: $osdkMetadata,
};
