import type { Automation, SimulationRequest } from '../types/workflow';

const automations: Automation[] = [
  {
    id: 'send-welcome-email',
    name: 'Send welcome email',
    description: 'Sends onboarding email with links.',
    params: [
      { key: 'template', label: 'Template', placeholder: 'welcome-day-one' },
      { key: 'channel', label: 'Channel', placeholder: 'email' },
    ],
  },
  {
    id: 'create-hris-profile',
    name: 'Create HRIS profile',
    description: 'Creates a starter profile in HRIS.',
    params: [
      { key: 'region', label: 'Region', placeholder: 'APAC' },
      { key: 'employmentType', label: 'Employment type', placeholder: 'Full-time' },
    ],
  },
  {
    id: 'provision-it-assets',
    name: 'Provision IT assets',
    description: 'Triggers laptop + account provisioning.',
    params: [
      { key: 'assetProfile', label: 'Asset profile', placeholder: 'Standard laptop' },
      { key: 'itQueue', label: 'IT queue', placeholder: 'onboarding-priority' },
    ],
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getAutomations(): Promise<Automation[]> {
  await delay(350);
  return automations;
}

export async function postSimulate(
  payload: SimulationRequest,
  visitedNodeIds: string[],
): Promise<{ logs: string[] }> {
  await delay(600);

  const logs: string[] = [];
  const visitedSet = new Set(visitedNodeIds);
  const visitedNodes = payload.nodes.filter((node) => visitedSet.has(node.id));
  const skippedNodes = payload.nodes.filter((node) => !visitedSet.has(node.id));

  visitedNodes.forEach((node) => {
    if (node.type === 'start') logs.push(`[Start] Workflow triggered — ${node.label}`);
    if (node.type === 'task') logs.push(`[Task] Assigned to HR — ${node.label}`);
    if (node.type === 'approval') logs.push(`[Approval] Waiting for Manager — ${node.label}`);
    if (node.type === 'automated') logs.push(`[Automated] Action fired — ${node.label}`);
    if (node.type === 'end') logs.push(`[End] Workflow completed — ${node.label}`);
  });

  if (skippedNodes.length > 0) {
    logs.push(`[Info] ${skippedNodes.length} step(s) were skipped in this linear prototype run.`);
  }
  logs.push(`[Info] Evaluated ${payload.edges.length} transitions in total.`);
  return { logs };
}
