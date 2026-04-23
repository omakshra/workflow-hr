import type { NodeProps } from 'reactflow';
import { Handle, Position } from 'reactflow';
import type { WorkflowNodeData } from '../types/workflow';

function BaseNode({
  nodeConfig,
  tone,
}: {
  nodeConfig: WorkflowNodeData;
  tone: 'start' | 'task' | 'approval' | 'automated' | 'end';
}) {
  return (
    <div className={`node-card node-${tone} execution-${nodeConfig.executionState}`}>
      <div className="node-type">{nodeConfig.type}</div>
      <div className="node-label">{nodeConfig.label}</div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export function StartNode({ data: nodeConfig }: NodeProps<WorkflowNodeData>) {
  return <BaseNode nodeConfig={nodeConfig} tone="start" />;
}

export function TaskNode({ data: nodeConfig }: NodeProps<WorkflowNodeData>) {
  return <BaseNode nodeConfig={nodeConfig} tone="task" />;
}

export function ApprovalNode({ data: nodeConfig }: NodeProps<WorkflowNodeData>) {
  return <BaseNode nodeConfig={nodeConfig} tone="approval" />;
}

export function AutomatedNode({ data: nodeConfig }: NodeProps<WorkflowNodeData>) {
  return <BaseNode nodeConfig={nodeConfig} tone="automated" />;
}

export function EndNode({ data: nodeConfig }: NodeProps<WorkflowNodeData>) {
  return <BaseNode nodeConfig={nodeConfig} tone="end" />;
}

export const flowNodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};
