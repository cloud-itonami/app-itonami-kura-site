import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBlueprintClassification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blueprintId: {
      displayName: 'BlueprintId';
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
    domainTag: {
      displayName: 'DomainTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isicRev5Code: {
      displayName: 'IsicRev5Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryCategory: {
      displayName: 'RegistryCategory';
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
   * Assigns or updates the ISIC Rev.5 classification and domain tag for a blueprint record, validated against the cloud-itonami registry catalog.
   */
  export interface Params {
    readonly blueprintId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainTag: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicRev5Code: ActionParam.PrimitiveType<'string'>;

    readonly registryCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns or updates the ISIC Rev.5 classification and domain tag for a blueprint record, validated against the cloud-itonami registry catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBlueprintClassification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBlueprintClassification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns or updates the ISIC Rev.5 classification and domain tag for a blueprint record, validated against the cloud-itonami registry catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blueprintId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domainTag
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicRev5Code
 * @param {ActionParam.PrimitiveType<"string">} [registryCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerBlueprintClassification extends ActionDefinition<registerBlueprintClassification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBlueprintClassification';
    description: 'Assigns or updates the ISIC Rev.5 classification and domain tag for a blueprint record, validated against the cloud-itonami registry catalog.';
    displayName: 'Register Blueprint Classification';
    modifiedEntities: {
      BlueprintRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBlueprintClassification.ParamsDefinition;
    rid: 'ri.action.register-blueprint-classification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-blueprint-classification';

    signatures: registerBlueprintClassification.Signatures;
  };
  apiName: 'registerBlueprintClassification';
  type: 'action';
  unsanitizedApiName: 'register-blueprint-classification';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBlueprintClassification: registerBlueprintClassification = {
  apiName: 'registerBlueprintClassification',
  type: 'action',
  unsanitizedApiName: 'register-blueprint-classification',
  osdkMetadata: $osdkMetadata,
};
