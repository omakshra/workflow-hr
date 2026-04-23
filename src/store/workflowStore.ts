import { addEdge, applyEdgeChanges, applyNodeChanges, type Connection, type EdgeChange, type NodeChange } from 'reactflow';
import { create } from 'zustand';
import { getAutomations, postSimulate } from '../api/mockApi';
import type { Automation, ExecutionState, NodeConfig, WorkflowEdge, WorkflowNode } from '../types/workflow';
import { serializeGraph } from '../utils/serializeGraph';

type WorkflowState = {
  workflowName: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
  automations: Automation[];
  simulationLogs: string[];
  isSimulating: boolean;
  setSelectedNode: (nodeId: string | null) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  updateNodeLabel: (nodeId: string, label: string) => void;
  updateNodeConfig: (nodeId: string, config: NodeConfig) => void;
  loadAutomations: () => Promise<void>;
  runSimulation: () => Promise<void>;
};

const starterNodes: WorkflowNode[] = [
  {
    id: 'start-1',
    type: 'start',
    position: { x: 50, y: 180 },
    data: {
      type: 'start',
      label: 'Candidate accepted offer',
      config: { note: 'Kickoff event from ATS' },
      executionState: 'idle',
    },
  },
  {
    id: 'task-1',
    type: 'task',
    position: { x: 330, y: 180 },
    data: {
      type: 'task',
      label: 'Collect onboarding docs',
      config: { owner: 'HR Coordinator', dueInDays: 2, checklist: 'ID proof\nBank details\nSigned NDA' },
      executionState: 'idle',
    },
  },
  {
    id: 'approval-1',
    type: 'approval',
    position: { x: 630, y: 180 },
    data: {
      type: 'approval',
      label: 'Manager approval',
      config: { approverRole: 'Hiring Manager', slaHours: 24 },
      executionState: 'idle',
    },
  },
  {
    id: 'automated-1',
    type: 'automated',
    position: { x: 930, y: 180 },
    data: {
      type: 'automated',
      label: 'Provision accounts',
      config: {
        automationId: 'provision-it-assets',
        retryOnFailure: true,
        params: { assetProfile: 'Standard laptop', itQueue: 'onboarding-priority' },
      },
      executionState: 'idle',
    },
  },
  {
    id: 'end-1',
    type: 'end',
    position: { x: 1230, y: 180 },
    data: {
      type: 'end',
      label: 'Employee ready for day one',
      config: { note: 'Workflow completed' },
      executionState: 'idle',
    },
  },
];

const starterEdges: WorkflowEdge[] = [
  { id: 'e1', source: 'start-1', target: 'task-1' },
  { id: 'e2', source: 'task-1', target: 'approval-1' },
  { id: 'e3', source: 'approval-1', target: 'automated-1' },
  { id: 'e4', source: 'automated-1', target: 'end-1' },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function getLinearExecutionPath(nodes: WorkflowNode[], edges: WorkflowEdge[]) {
  const startNode = nodes.find((node) => node.data.type === 'start') ?? nodes[0];
  if (!startNode) return [];

  const visited = new Set<string>();
  const orderedNodes: WorkflowNode[] = [];
  let currentNode = startNode;

  // keeping execution linear for now — can evolve into full engine later
  while (currentNode && !visited.has(currentNode.id)) {
    orderedNodes.push(currentNode);
    visited.add(currentNode.id);

    const nextEdge = edges.find((edge) => edge.source === currentNode.id);
    if (!nextEdge) break;
    const nextNode = nodes.find((node) => node.id === nextEdge.target);
    if (!nextNode) break;
    currentNode = nextNode;
  }

  return orderedNodes;
}

function setNodeExecutionState(
  workflowState: WorkflowNode[],
  nodeId: string,
  executionState: ExecutionState,
) {
  return workflowState.map((node) =>
    node.id === nodeId ? { ...node, data: { ...node.data, executionState } } : node,
  );
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  workflowName: 'Employee Onboarding Flow',
  nodes: starterNodes,
  edges: starterEdges,
  selectedNodeId: null,
  automations: [],
  simulationLogs: [],
  isSimulating: false,
  setSelectedNode: (nodeId) => set({ selectedNodeId: nodeId }),
  onNodesChange: (changes) => set((workflowState) => ({ nodes: applyNodeChanges(changes, workflowState.nodes) })),
  onEdgesChange: (changes) => set((workflowState) => ({ edges: applyEdgeChanges(changes, workflowState.edges) })),
  onConnect: (connection) =>
    set((workflowState) => ({ edges: addEdge({ ...connection, animated: true }, workflowState.edges) })),
  updateNodeLabel: (nodeId, label) =>
    set((workflowState) => ({
      nodes: workflowState.nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, label } } : node,
      ),
    })),
  updateNodeConfig: (nodeId, config) =>
    set((workflowState) => ({
      nodes: workflowState.nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, config } } : node,
      ),
    })),
  loadAutomations: async () => {
    const automationList = await getAutomations();
    set({ automations: automationList });
  },
  runSimulation: async () => {
    const { nodes, edges } = get();
    const runPath = getLinearExecutionPath(nodes, edges);
    const visitedNodeIds = runPath.map((node) => node.id);
    const visitedSet = new Set(visitedNodeIds);

    set({
      isSimulating: true,
      simulationLogs: [],
      nodes: nodes.map((node) => ({ ...node, data: { ...node.data, executionState: 'idle' } })),
    });

    try {
      const payload = serializeGraph(nodes, edges);
      const result = await postSimulate(payload, visitedNodeIds);

      for (const node of runPath) {
        set((workflowState) => ({
          nodes: setNodeExecutionState(workflowState.nodes, node.id, 'running'),
        }));
        await delay(260);
        set((workflowState) => ({
          nodes: setNodeExecutionState(workflowState.nodes, node.id, 'completed'),
        }));
      }

      set((workflowState) => ({
        simulationLogs: result.logs,
        nodes: workflowState.nodes.map((node) =>
          visitedSet.has(node.id)
            ? node
            : { ...node, data: { ...node.data, executionState: 'skipped' } },
        ),
      }));
    } finally {
      set({ isSimulating: false });
    }
  },
}));
