import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runDesignQualityAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregateScore: {
      displayName: 'AggregateScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    auditedAt: {
      displayName: 'AuditedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    converged: {
      displayName: 'Converged';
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
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    gateStatus: {
      displayName: 'GateStatus';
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
   * Executes the deterministic HIG/WCAG audit against a page artifact and records the aggregate score, findings, and gate status.
   */
  export interface Params {
    readonly aggregateScore: ActionParam.PrimitiveType<'double'>;

    readonly auditedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly converged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount: ActionParam.PrimitiveType<'integer'>;

    readonly gateStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the deterministic HIG/WCAG audit against a page artifact and records the aggregate score, findings, and gate status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runDesignQualityAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runDesignQualityAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the deterministic HIG/WCAG audit against a page artifact and records the aggregate score, findings, and gate status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} aggregateScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [converged]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} findingsCount
 * @param {ActionParam.PrimitiveType<"string">} gateStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runDesignQualityAudit extends ActionDefinition<runDesignQualityAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runDesignQualityAudit';
    description: 'Executes the deterministic HIG/WCAG audit against a page artifact and records the aggregate score, findings, and gate status.';
    displayName: 'Run Design Quality Audit';
    modifiedEntities: {
      DesignAuditResult: {
        created: true;
        modified: false;
      };
    };
    parameters: runDesignQualityAudit.ParamsDefinition;
    rid: 'ri.action.run-design-quality-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-design-quality-audit';

    signatures: runDesignQualityAudit.Signatures;
  };
  apiName: 'runDesignQualityAudit';
  type: 'action';
  unsanitizedApiName: 'run-design-quality-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const runDesignQualityAudit: runDesignQualityAudit = {
  apiName: 'runDesignQualityAudit',
  type: 'action',
  unsanitizedApiName: 'run-design-quality-audit',
  osdkMetadata: $osdkMetadata,
};
