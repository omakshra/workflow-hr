import { useWorkflowStore } from '../store/workflowStore';

export function SimulationPanel() {
  const { runSimulation, simulationLogs, isSimulating } = useWorkflowStore();

  return (
    <section className="simulation-panel">
      <div className="simulation-header">
        <h2>Workflow simulation</h2>
        <button onClick={runSimulation} disabled={isSimulating} type="button">
          {isSimulating ? 'Simulating...' : 'Run simulation'}
        </button>
      </div>
      {simulationLogs.length === 0 ? (
        <p className="muted">No run yet. Hit the button to simulate this workflow.</p>
      ) : (
        <ul className="log-list">
          {simulationLogs.map((line, index) => (
            <li key={`${index}-${line}`}>{line}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
