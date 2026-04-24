import React from 'react';
import { Play, ClipboardList, CheckCircle2, Zap, Flag } from 'lucide-react';
import { NodeType } from '../../../types/workflow';

const NODE_TYPES: { type: NodeType; label: string; icon: React.ReactNode; description: string }[] = [
  { type: 'start', label: 'Start Node', icon: <Play size={20} />, description: 'Beginning of the workflow' },
  { type: 'task', label: 'Task Node', icon: <ClipboardList size={20} />, description: 'Assign a task to someone' },
  { type: 'approval', label: 'Approval Node', icon: <CheckCircle2 size={20} />, description: 'Requires approval to proceed' },
  { type: 'automation', label: 'Automation Node', icon: <Zap size={20} />, description: 'Trigger an automated action' },
  { type: 'end', label: 'End Node', icon: <Flag size={20} />, description: 'End of the workflow' },
];

export const Sidebar = () => {
  const onDragStart = (event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-72 bg-white border-r border-slate-200 p-6 flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-1">HR Designer</h2>
        <p className="text-sm text-slate-500">Drag & drop nodes to canvas</p>
      </div>

      <div className="flex flex-col gap-3">
        {NODE_TYPES.map((node) => (
          <div
            key={node.type}
            className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-grab hover:border-indigo-400 hover:shadow-sm transition-all group"
            onDragStart={(event) => onDragStart(event, node.type)}
            draggable
          >
            <div className="p-2 bg-white rounded-lg border border-slate-100 group-hover:bg-indigo-50 transition-colors">
              {node.icon}
            </div>
            <div>
              <div className="font-semibold text-slate-800 text-sm">{node.label}</div>
              <div className="text-[11px] text-slate-500">{node.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto p-4 bg-indigo-50 rounded-xl border border-indigo-100">
        <h3 className="text-xs font-bold text-indigo-900 uppercase tracking-wider mb-2">Instructions</h3>
        <ul className="text-[11px] text-indigo-700 space-y-2 list-disc pl-4">
          <li>Connect nodes by dragging edges.</li>
          <li>Select a node to configure settings.</li>
          <li>Right-click or use trash icon to delete.</li>
        </ul>
      </div>
    </aside>
  );
};
