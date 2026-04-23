import { useMemo } from 'react';
import { ApprovalNodeForm } from '../forms/ApprovalNodeForm';
import { AutomatedNodeForm } from '../forms/AutomatedNodeForm';
import { BasicNodeForm } from '../forms/BasicNodeForm';
import { TaskNodeForm } from '../forms/TaskNodeForm';
import { useWorkflowStore } from '../store/workflowStore';
import type { ApprovalConfig, AutomatedConfig, BasicConfig, TaskConfig } from '../types/workflow';

export function NodeConfigPanel() {
  const {
    nodes,
    selectedNodeId,
    updateNodeLabel,
    updateNodeConfig,
    automations,
    loadAutomations,
  } = useWorkflowStore();

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId],
  );

  if (!selectedNode) {
    return (
      <aside className="panel">
        <h2>Node configuration</h2>
        <p className="muted">Click a node to edit details.</p>
      </aside>
    );
  }

  const onLabelChange = (value: string) => updateNodeLabel(selectedNode.id, value);

  return (
    <aside className="panel">
      <h2>Node configuration</h2>
      <p className="muted">Type: {selectedNode.data.type}</p>

      <label>
        Label
        <input value={selectedNode.data.label} onChange={(event) => onLabelChange(event.target.value)} />
      </label>

      {selectedNode.data.type === 'task' ? (
        <TaskNodeForm
          value={selectedNode.data.config as TaskConfig}
          onChange={(next) => updateNodeConfig(selectedNode.id, next)}
        />
      ) : null}

      {selectedNode.data.type === 'approval' ? (
        <ApprovalNodeForm
          value={selectedNode.data.config as ApprovalConfig}
          onChange={(next) => updateNodeConfig(selectedNode.id, next)}
        />
      ) : null}

      {selectedNode.data.type === 'automated' ? (
        <>
          <button className="secondary-btn" onClick={loadAutomations} type="button">
            Refresh automations
          </button>
          <AutomatedNodeForm
            value={selectedNode.data.config as AutomatedConfig}
            automations={automations}
            onChange={(next) => updateNodeConfig(selectedNode.id, next)}
          />
        </>
      ) : null}

      {selectedNode.data.type === 'start' || selectedNode.data.type === 'end' ? (
        <BasicNodeForm
          value={selectedNode.data.config as BasicConfig}
          onChange={(next) => updateNodeConfig(selectedNode.id, next)}
        />
      ) : null}
    </aside>
  );
}
