import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifySupplyChainNode {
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
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeType: {
      displayName: 'NodeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    region: {
      displayName: 'Region';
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
   * Mark a supply chain node as certified for compliance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly nodeType: ActionParam.PrimitiveType<'string'>;

    readonly region: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a supply chain node as certified for compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifySupplyChainNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifySupplyChainNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a supply chain node as certified for compliance.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"string">} nodeType
 * @param {ActionParam.PrimitiveType<"string">} region
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifySupplyChainNode extends ActionDefinition<certifySupplyChainNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifySupplyChainNode';
    description: 'Mark a supply chain node as certified for compliance.';
    displayName: 'Certify Supply Chain Node';
    modifiedEntities: {
      SupplyChainNode: {
        created: true;
        modified: false;
      };
    };
    parameters: certifySupplyChainNode.ParamsDefinition;
    rid: 'ri.action.certify-supply-chain-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-supply-chain-node';

    signatures: certifySupplyChainNode.Signatures;
  };
  apiName: 'certifySupplyChainNode';
  type: 'action';
  unsanitizedApiName: 'certify-supply-chain-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifySupplyChainNode: certifySupplyChainNode = {
  apiName: 'certifySupplyChainNode',
  type: 'action',
  unsanitizedApiName: 'certify-supply-chain-node',
  osdkMetadata: $osdkMetadata,
};
