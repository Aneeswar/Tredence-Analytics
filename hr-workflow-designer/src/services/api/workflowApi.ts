import type { AutomationAction, WorkflowSimulationResult } from '../../types/workflow';

const MOCK_AUTOMATIONS: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'slack_notify', label: 'Slack Notification', params: ['channel', 'message'] },
];

export const workflowApi = {
  getAutomations: async (): Promise<AutomationAction[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_AUTOMATIONS;
  },

  simulateWorkflow: async (workflowJson: any): Promise<WorkflowSimulationResult> => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const { nodes, edges } = workflowJson;
    const steps: WorkflowSimulationResult['steps'] = [];
    const errors: string[] = [];

    // Basic Validation
    const startNodes = nodes.filter((n: any) => n.data.type === 'start');
    if (startNodes.length === 0) {
      errors.push('Workflow must have a Start node.');
    } else if (startNodes.length > 1) {
      errors.push('Workflow can only have one Start node.');
    }

    // Check if everything is connected
    if (nodes.length > 1 && edges.length === 0) {
      errors.push('Workflow nodes are not connected.');
    }

    if (errors.length > 0) {
      return { success: false, steps, errors };
    }

    // Simulate step-by-step execution
    for (const node of nodes) {
      steps.push({
        nodeId: node.id,
        status: 'success',
        message: `Executed node: ${node.data.title || node.id}`,
        timestamp: new Date().toISOString(),
      });
    }

    return {
      success: true,
      steps,
    };
  },
};
