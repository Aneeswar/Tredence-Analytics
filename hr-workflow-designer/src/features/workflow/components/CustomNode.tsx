import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { AppNodeData } from '../../../types/workflow';
import { Play, ClipboardList, CheckCircle2, Zap, Flag, Trash2 } from 'lucide-react';
import { useWorkflowStore } from '../store/useWorkflowStore';

const nodeIcons = {
  start: <Play className="w-5 h-5 text-green-500" />,
  task: <ClipboardList className="w-5 h-5 text-blue-500" />,
  approval: <CheckCircle2 className="w-5 h-5 text-amber-500" />,
  automation: <Zap className="w-5 h-5 text-purple-500" />,
  end: <Flag className="w-5 h-5 text-red-500" />,
};

const nodeStyles = {
  start: 'border-green-200 bg-green-50',
  task: 'border-blue-200 bg-blue-50',
  approval: 'border-amber-200 bg-amber-50',
  automation: 'border-purple-200 bg-purple-50',
  end: 'border-red-200 bg-red-50',
};

export const CustomNode = memo(({ id, data, selected }: NodeProps) => {
  const nodeData = data as unknown as AppNodeData;
  const deleteNode = useWorkflowStore((s) => s.deleteNode);

  return (
    <div className={`px-4 py-3 shadow-md rounded-lg border-2 min-w-[150px] transition-all ${
      selected ? 'border-indigo-500 ring-2 ring-indigo-200' : nodeStyles[nodeData.type]
    }`}>
      {nodeData.type !== 'start' && (
        <Handle type="target" position={Position.Top} className="w-3 h-3 bg-slate-400" />
      )}
      
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {nodeIcons[nodeData.type]}
          <div className="font-semibold text-slate-800 text-sm">
            {nodeData.title || `${nodeData.type.charAt(0).toUpperCase()}${nodeData.type.slice(1)}`}
          </div>
        </div>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            deleteNode(id);
          }}
          className="p-1 hover:bg-red-100 rounded text-red-400 hover:text-red-600 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="mt-1 text-[10px] text-slate-500 font-medium uppercase tracking-wider">
        {nodeData.type}
      </div>

      {nodeData.type !== 'end' && (
        <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-slate-400" />
      )}
    </div>
  );
});

CustomNode.displayName = 'CustomNode';
