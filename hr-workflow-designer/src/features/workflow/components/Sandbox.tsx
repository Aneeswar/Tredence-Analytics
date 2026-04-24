import { useState } from 'react';
import { useWorkflowStore } from '../store/useWorkflowStore';
import { workflowApi } from '../../../services/api/workflowApi';
import type { WorkflowSimulationStep } from '../../../types/workflow';
import { Play, Activity, AlertCircle, CheckCircle2 } from 'lucide-react';

export const Sandbox = () => {
  const { nodes, edges } = useWorkflowStore();
  const [logs, setLogs] = useState<WorkflowSimulationStep[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulate = async () => {
    setIsSimulating(true);
    setLogs([]);
    setErrors([]);

    const workflowJson = { nodes, edges };
    const result = await workflowApi.simulateWorkflow(workflowJson);

    if (result.success) {
      setLogs(result.steps);
    } else {
      setErrors(result.errors || ['Unknown validation error']);
    }
    setIsSimulating(false);
  };

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-full max-w-2xl px-4">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={18} className="text-indigo-500" />
            <span className="font-bold text-slate-900">Workflow Sandbox</span>
          </div>
          <button
            onClick={handleSimulate}
            disabled={isSimulating}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-bold text-sm transition-all ${
              isSimulating 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
            }`}
          >
            <Play size={14} fill="currentColor" />
            {isSimulating ? 'Simulating...' : 'Run Simulation'}
          </button>
        </div>

        {(logs.length > 0 || errors.length > 0) && (
          <div className="p-4 max-h-48 overflow-y-auto bg-slate-50/50">
            {errors.map((err, i) => (
              <div key={i} className="flex items-center gap-2 text-red-600 text-xs mb-2 animate-in fade-in slide-in-from-bottom-1">
                <AlertCircle size={14} />
                <span>{err}</span>
              </div>
            ))}
            {logs.map((log, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-600 text-xs mb-2 animate-in fade-in slide-in-from-bottom-1" style={{ animationDelay: `${i * 100}ms` }}>
                <CheckCircle2 size={14} className="text-green-500" />
                <span className="font-mono">{new Date(log.timestamp).toLocaleTimeString()}</span>
                <span className="font-medium">{log.message}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
