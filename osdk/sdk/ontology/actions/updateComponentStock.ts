import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateComponentStock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentCategory: {
      displayName: 'ComponentCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentName: {
      displayName: 'ComponentName';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isObsolete: {
      displayName: 'IsObsolete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stockQuantity: {
      displayName: 'StockQuantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    unitPrice: {
      displayName: 'UnitPrice';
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
   * Adjust the stock quantity of a semiconductor component.
   */
  export interface Params {
    readonly componentCategory: ActionParam.PrimitiveType<'string'>;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isObsolete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stockQuantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly unitPrice: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adjust the stock quantity of a semiconductor component.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateComponentStock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateComponentStock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adjust the stock quantity of a semiconductor component.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentCategory
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isObsolete]
 * @param {ActionParam.PrimitiveType<"integer">} [stockQuantity]
 * @param {ActionParam.PrimitiveType<"double">} unitPrice
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateComponentStock extends ActionDefinition<updateComponentStock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateComponentStock';
    description: 'Adjust the stock quantity of a semiconductor component.';
    displayName: 'Update Component Stock';
    modifiedEntities: {
      SemiconductorComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: updateComponentStock.ParamsDefinition;
    rid: 'ri.action.update-component-stock';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-component-stock';

    signatures: updateComponentStock.Signatures;
  };
  apiName: 'updateComponentStock';
  type: 'action';
  unsanitizedApiName: 'update-component-stock';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateComponentStock: updateComponentStock = {
  apiName: 'updateComponentStock',
  type: 'action',
  unsanitizedApiName: 'update-component-stock',
  osdkMetadata: $osdkMetadata,
};
