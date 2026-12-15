import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyClaimEpistemicStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimText: {
      displayName: 'ClaimText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    classification: {
      displayName: 'Classification';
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
    falsifiabilityNote: {
      displayName: 'FalsifiabilityNote';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceMethod: {
      displayName: 'SourceMethod';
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
   * Sets the classification of a claim to 'measured' or 'modelled' and records the source method, enforcing the page's core thesis that every number is either measured or labelled as m
   */
  export interface Params {
    readonly claimText: ActionParam.PrimitiveType<'string'>;

    readonly classification: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly falsifiabilityNote?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceMethod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the classification of a claim to 'measured' or 'modelled' and records the source method, enforcing the page's core thesis that every number is either measured or labelled as m
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyClaimEpistemicStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyClaimEpistemicStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the classification of a claim to 'measured' or 'modelled' and records the source method, enforcing the page's core thesis that every number is either measured or labelled as m
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimText
 * @param {ActionParam.PrimitiveType<"string">} classification
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [falsifiabilityNote]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyClaimEpistemicStatus extends ActionDefinition<classifyClaimEpistemicStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyClaimEpistemicStatus';
    description: "Sets the classification of a claim to 'measured' or 'modelled' and records the source method, enforcing the page's core thesis that every number is either measured or labelled as m";
    displayName: 'Classify Claim Epistemic Status';
    modifiedEntities: {
      ClaimRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyClaimEpistemicStatus.ParamsDefinition;
    rid: 'ri.action.classify-claim-epistemic-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-claim-epistemic-status';

    signatures: classifyClaimEpistemicStatus.Signatures;
  };
  apiName: 'classifyClaimEpistemicStatus';
  type: 'action';
  unsanitizedApiName: 'classify-claim-epistemic-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyClaimEpistemicStatus: classifyClaimEpistemicStatus = {
  apiName: 'classifyClaimEpistemicStatus',
  type: 'action',
  unsanitizedApiName: 'classify-claim-epistemic-status',
  osdkMetadata: $osdkMetadata,
};
