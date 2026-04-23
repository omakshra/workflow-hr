import { useEffect } from 'react';
import { ReactFlowProvider } from 'reactflow';
import { WorkflowCanvas } from './canvas/WorkflowCanvas';
import { NodeConfigPanel } from './panels/NodeConfigPanel';
import { SimulationPanel } from './panels/SimulationPanel';
import { useWorkflowStore } from './store/workflowStore';

export default function App() {
  const workflowName = useWorkflowStore((state) => state.workflowName);
  const loadAutomations = useWorkflowStore((state) => state.loadAutomations);

  useEffect(() => {
    // Keep this eager so the dropdown feels responsive once node is selected.
    void loadAutomations();
  }, [loadAutomations]);

  return (
    <ReactFlowProvider>
      <div className="app-shell">
        <header className="topbar">
          <div>
            <h1>FlowForgeHR</h1>
            <p>
              {workflowName} - sketch HR workflows, tweak node configs, and run quick simulations.
            </p>
          </div>
        </header>

        <main className="layout">
          <WorkflowCanvas />
          <NodeConfigPanel />
        </main>

        <SimulationPanel />
      </div>
    </ReactFlowProvider>
  );
}
