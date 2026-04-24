import { useEffect, useState } from 'react';
import { useWorkflowStore } from '../store/useWorkflowStore';
import { workflowApi } from '../../../services/api/workflowApi';
import type { AutomationAction } from '../../../types/workflow';
import { X, Save } from 'lucide-react';

export const ConfigPanel = () => {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);
  const node = useWorkflowStore((s) => s.nodes.find((n) => n.id === selectedNodeId));
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode);

  const [automations, setAutomations] = useState<AutomationAction[]>([]);

  useEffect(() => {
    workflowApi.getAutomations().then(setAutomations);
  }, []);

  if (!node) return null;

  const { data } = node;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    if (type === 'checkbox') {
      updateNodeData(node.id, { [name]: (e.target as HTMLInputElement).checked });
    } else {
      updateNodeData(node.id, { [name]: value });
    }
  };

  const renderFields = () => {
    switch (data.type) {
      case 'start':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={data.title || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            {/* Metadata key-value could be added here */}
          </div>
        );
      case 'task':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={data.title || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea
                name="description"
                value={(data as any).description || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none h-20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Assignee</label>
              <input
                type="text"
                name="assignee"
                value={(data as any).assignee || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={(data as any).dueDate || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>
        );
      case 'approval':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={data.title || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Approver Role</label>
              <select
                name="approverRole"
                value={(data as any).approverRole || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="">Select Role</option>
                <option value="manager">Manager</option>
                <option value="hr_lead">HR Lead</option>
                <option value="department_head">Department Head</option>
              </select>
            </div>
          </div>
        );
      case 'automation':
        const selectedAction = automations.find(a => a.id === (data as any).actionId);
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Action</label>
              <select
                name="actionId"
                value={(data as any).actionId || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="">Select Action</option>
                {automations.map(a => <option key={a.id} value={a.id}>{a.label}</option>)}
              </select>
            </div>
            {selectedAction && selectedAction.params.map(param => (
               <div key={param}>
                <label className="block text-sm font-medium text-slate-700 mb-1 capitalize">{param}</label>
                <input
                  type="text"
                  placeholder={`Enter ${param}`}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            ))}
          </div>
        );
      case 'end':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Summary Message</label>
              <input
                type="text"
                name="endMessage"
                value={(data as any).endMessage || ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="summaryFlag"
                id="summaryFlag"
                checked={(data as any).summaryFlag || false}
                onChange={handleInputChange}
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
              />
              <label htmlFor="summaryFlag" className="text-sm font-medium text-slate-700">Include summary flag</label>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-80 bg-white border-l border-slate-200 flex flex-col shadow-xl animate-in slide-in-from-right duration-200">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <h3 className="font-bold text-slate-900">Configure {data.type.charAt(0).toUpperCase() + data.type.slice(1)}</h3>
        <button onClick={() => setSelectedNode(null)} className="p-1 hover:bg-slate-200 rounded-full transition-colors">
          <X size={18} className="text-slate-500" />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {renderFields()}
      </div>

      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <button 
          onClick={() => setSelectedNode(null)}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          <Save size={16} /> Save Changes
        </button>
      </div>
    </div>
  );
};
