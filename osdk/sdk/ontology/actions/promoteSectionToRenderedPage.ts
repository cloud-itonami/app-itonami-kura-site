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
    heading: {
      displayName: 'Heading';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    renderOrder: {
      displayName: 'RenderOrder';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sectionId: {
      displayName: 'SectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thesisAlignment: {
      displayName: 'ThesisAlignment';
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
   * Marks a page section as approved for inclusion in the rendered public HTML output, requiring a passing design audit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heading: ActionParam.PrimitiveType<'string'>;

    readonly renderOrder?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sectionId: ActionParam.PrimitiveType<'string'>;

    readonly thesisAlignment: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a page section as approved for inclusion in the rendered public HTML output, requiring a passing design audit.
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
 * Marks a page section as approved for inclusion in the rendered public HTML output, requiring a passing design audit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} heading
 * @param {ActionParam.PrimitiveType<"integer">} [renderOrder]
 * @param {ActionParam.PrimitiveType<"string">} sectionId
 * @param {ActionParam.PrimitiveType<"string">} thesisAlignment
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteSectionToRenderedPage extends ActionDefinition<promoteSectionToRenderedPage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteSectionToRenderedPage';
    description: 'Marks a page section as approved for inclusion in the rendered public HTML output, requiring a passing design audit.';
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
