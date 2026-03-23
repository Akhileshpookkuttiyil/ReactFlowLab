import React, { useCallback, useEffect, useState } from 'react';
import { 
  ReactFlow,
  addEdge, 
  Background, 
  Controls, 
  MiniMap, 
  useNodesState, 
  useEdgesState 
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import axios from 'axios';

const initialNodes = [
  { id: '1', type: 'default', position: { x: 100, y: 100 }, data: { label: 'Start Node' } },
  { id: '2', type: 'default', position: { x: 100, y: 200 }, data: { label: 'Process Node' } },
];

const initialEdges = [{ id: 'e1-2', source: '1', target: '2' }];

const API_BASE_URL = 'http://localhost:5000/api';

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [flowId, setFlowId] = useState(null);
  const [loading, setLoading] = useState(false);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const saveFlow = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/flow`, {
        id: flowId,
        name: 'My Awesome Flow',
        nodes,
        edges,
        viewport: { x: 0, y: 0, zoom: 1 }
      });
      setFlowId(response.data._id);
      alert('✅ Flow saved successfully!');
    } catch (error) {
      console.error('Error saving flow:', error);
      alert('❌ Failed to save flow.');
    } finally {
      setLoading(false);
    }
  };

  const loadLatestFlow = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/flows`);
      if (response.data.length > 0) {
        const latest = response.data[response.data.length - 1];
        const res = await axios.get(`${API_BASE_URL}/flow/${latest._id}`);
        setNodes(res.data.nodes);
        setEdges(res.data.edges);
        setFlowId(res.data._id);
      }
    } catch (error) {
      console.error('Error loading flow:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '10px', background: '#242424', color: 'white', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>🌊 React Flow Lab</h2>
        <button onClick={saveFlow} disabled={loading}>
          {loading ? 'Saving...' : 'Save Flow'}
        </button>
        <button onClick={loadLatestFlow} disabled={loading}>
          Load Latest
        </button>
        <button onClick={() => {
          const id = `${nodes.length + 1}`;
          const newNode = {
            id,
            type: 'default',
            position: { x: Math.random() * 400, y: Math.random() * 400 },
            data: { label: `Node ${id}` }
          };
          setNodes((nds) => nds.concat(newNode));
        }}>
          + Add Node
        </button>
      </div>
      <div style={{ flex: 1, position: 'relative' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <Background variant="dots" gap={12} size={1} />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </div>
  );
}
