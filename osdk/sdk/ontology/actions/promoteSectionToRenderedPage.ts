import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteSectionToRenderedPage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    promotedAt: {
      displayName: 'PromotedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rendered: {
      displayName: 'Rendered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sectionTitle: {
      displayName: 'SectionTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcePath: {
      displayName: 'SourcePath';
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
   * Promotes a page section from draft to rendered, requiring a passing design quality audit gate.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly promotedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rendered: ActionParam.PrimitiveType<'boolean'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sectionTitle: ActionParam.PrimitiveType<'string'>;

    readonly sourcePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a page section from draft to rendered, requiring a passing design quality audit gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteSectionToRenderedPage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteSectionToRenderedPage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a page section from draft to rendered, requiring a passing design quality audit gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [promotedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} rendered
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sectionTitle
 * @param {ActionParam.PrimitiveType<"string">} sourcePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteSectionToRenderedPage extends ActionDefinition<promoteSectionToRenderedPage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteSectionToRenderedPage';
    description: 'Promotes a page section from draft to rendered, requiring a passing design quality audit gate.';
    displayName: 'Promote Section to Rendered Page';
    modifiedEntities: {
      PageSection: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteSectionToRenderedPage.ParamsDefinition;
    rid: 'ri.action.promote-section-to-rendered-page';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-section-to-rendered-page';

    signatures: promoteSectionToRenderedPage.Signatures;
  };
  apiName: 'promoteSectionToRenderedPage';
  type: 'action';
  unsanitizedApiName: 'promote-section-to-rendered-page';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteSectionToRenderedPage: promoteSectionToRenderedPage = {
  apiName: 'promoteSectionToRenderedPage',
  type: 'action',
  unsanitizedApiName: 'promote-section-to-rendered-page',
  osdkMetadata: $osdkMetadata,
};
