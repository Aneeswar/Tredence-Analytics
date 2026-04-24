import React, { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  Panel,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useWorkflowStore } from '../store/useWorkflowStore';
import { CustomNode } from './CustomNode';
import { Sidebar } from './Sidebar';
import { ConfigPanel } from './ConfigPanel';
import { Sandbox } from './Sandbox';
import { AppNode, NodeType } from '../../../types/workflow';

const nodeTypes = {
  start: CustomNode,
  task: CustomNode,
  approval: CustomNode,
  automation: CustomNode,
  end: CustomNode,
};

const WorkflowEditor = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { 
    nodes, 
    edges, 
    onNodesChange, 
    onEdgesChange, 
    onConnect, 
    addNode, 
    setSelectedNode 
  } = useWorkflowStore();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!type) return;

      const position = { x: event.clientX - 300, y: event.clientY - 100 }; // Adjust for sidebar
      
      const newNode: AppNode = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { 
          title: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
          type 
        } as any,
      };

      addNode(newNode);
    },
    [addNode]
  );

  return (
    <div className="flex h-screen w-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      <Sidebar />
      
      <div className="flex-1 relative" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          onNodeClick={(_, node) => setSelectedNode(node.id)}
          onPaneClick={() => setSelectedNode(null)}
          fitView
          className="bg-slate-50"
        >
          <Background color="#cbd5e1" gap={20} />
          <Controls />
          <Panel position="top-right" className="flex gap-2">
             <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-600 uppercase tracking-tighter">Live Designer</span>
             </div>
          </Panel>
        </ReactFlow>
        
        <Sandbox />
      </div>

      <ConfigPanel />
    </div>
  );
};

export const WorkflowDesigner = () => (
  <ReactFlowProvider>
    <WorkflowEditor />
  </ReactFlowProvider>
);
