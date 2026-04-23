import type { Edge, Node } from 'reactflow';

export type WorkflowNodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';
export type ExecutionState = 'idle' | 'running' | 'completed' | 'skipped';

export type TaskConfig = {
  owner: string;
  dueInDays: number;
  checklist: string;
};

export type ApprovalConfig = {
  approverRole: string;
  slaHours: number;
};

export type AutomatedConfig = {
  automationId: string;
  retryOnFailure: boolean;
  params: Record<string, string>;
};

export type BasicConfig = {
  note: string;
};

export type NodeConfig = TaskConfig | ApprovalConfig | AutomatedConfig | BasicConfig;

export type WorkflowNodeData = {
  type: WorkflowNodeType;
  label: string;
  config: NodeConfig;
  executionState: ExecutionState;
};

export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

export type Automation = {
  id: string;
  name: string;
  description: string;
  params: Array<{
    key: string;
    label: string;
    placeholder: string;
  }>;
};

export type SimulationRequest = {
  nodes: Array<{
    id: string;
    type: WorkflowNodeType;
    label: string;
    config: NodeConfig;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
};
