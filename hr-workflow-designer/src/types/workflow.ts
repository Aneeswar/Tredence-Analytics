import { Node, Edge } from '@xyflow/react';

export type NodeType = 'start' | 'task' | 'approval' | 'automation' | 'end';

export interface BaseNodeData extends Record<string, unknown> {
  title: string;
  type: NodeType;
}

export interface StartNodeData extends BaseNodeData {
  type: 'start';
  metadata: Record<string, string>;
}

export interface TaskNodeData extends BaseNodeData {
  type: 'task';
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields: Record<string, string>;
}

export interface ApprovalNodeData extends BaseNodeData {
  type: 'approval';
  approverRole?: string;
  autoApproveThreshold?: number;
}

export interface AutomationNodeData extends BaseNodeData {
  type: 'automation';
  actionId?: string;
  parameters: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  type: 'end';
  endMessage?: string;
  summaryFlag: boolean;
}

export type AppNodeData = 
  | StartNodeData 
  | TaskNodeData 
  | ApprovalNodeData 
  | AutomationNodeData 
  | EndNodeData;

export type AppNode = Node<AppNodeData>;
export type AppEdge = Edge;

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface WorkflowSimulationStep {
  nodeId: string;
  status: 'success' | 'failure' | 'pending';
  message: string;
  timestamp: string;
}

export interface WorkflowSimulationResult {
  success: boolean;
  steps: WorkflowSimulationStep[];
  errors?: string[];
}
