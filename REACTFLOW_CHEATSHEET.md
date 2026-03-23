# 🌊 React Flow Master Cheatsheet (v12)

Since you've handled the MERN backend, it's time to build a powerful "Flow Builder" on the frontend. Use this guide to master the React Flow UI.

---

## 1. 🏗️ How to Create a New Node (Button Logic)
To add a node on click, you use the `setNodes` state updater.

```javascript
import { useReactFlow } from '@xyflow/react';

const AddNodeButton = () => {
  const { setNodes } = useReactFlow();

  const handleAdd = () => {
    const newNode = {
      id: `${Date.now()}`, // Unique ID
      type: 'default', // 'input', 'output', or 'default'
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { label: `New Node ${Date.now()}` },
    };
    
    setNodes((nds) => nds.concat(newNode));
  };

  return <button onClick={handleAdd}>Add Node</button>;
};
```

---

## 2. 🎨 Creating a Custom Node (The Core Skill)
Standard nodes are boring. Custom nodes allow you to build complex UIs (like "Product Card" nodes for eCommerce).

**Step 1: Create the Component**
```jsx
// src/components/ColorNode.jsx
import { Handle, Position } from '@xyflow/react';

export default function ColorNode({ data }) {
  return (
    <div style={{ background: '#fff', border: '2px solid #646cff', borderRadius: 8, padding: 10 }}>
      <Handle type="target" position={Position.Top} />
      <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{data.label}</div>
      <input type="color" defaultValue={data.color} onChange={(evt) => data.onChange(evt.target.value)} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
```

**Step 2: Register it in App.jsx**
```javascript
import ColorNode from './components/ColorNode';

const nodeTypes = { colorNode: ColorNode }; // Map name to component

// In <ReactFlow />
<ReactFlow nodes={nodes} nodeTypes={nodeTypes} ... />
```

---

## 3. 🔌 Handling Connections
This is where logic happens when two nodes meet.

```javascript
const onConnect = useCallback(
  (params) => setEdges((eds) => addEdge({ 
    ...params, 
    style: { stroke: '#646cff', strokeWidth: 2 }, // Apply custom styling to lines
    animated: true // Makes the line flow!
  }, eds)),
  [setEdges]
);
```

---

## 4. 🧠 The Hooks You MUST Know
These help you control the flow from outside the `<ReactFlow>` component.

| Hook | Purpose |
| :--- | :--- |
| `useReactFlow` | Full control: `addNodes()`, `fitView()`, `getNodes()`, `toObject()`. |
| `useNodesState` | Managed state for nodes (handling dragging/selection automatically). |
| `useStore` | Deep access to the engine's internal state (Z-index, viewport, etc). |

---

## 5. 💾 Persisting Data (MERN Style)
To save everything to your Express backend:

```javascript
const { toObject } = useReactFlow();

const onSave = async () => {
  const flow = toObject(); // Returns { nodes: [], edges: [], viewport: {} }
  await axios.post('/api/save-flow', flow);
};
```

---

## 💡 Pro Tip for MERN Devs:
Treat nodes like **Documents** in MongoDB. When you update a node's `data.label` on the frontend, you're essentially preparing a `PATCH` request for your backend!

Happy building! 🚀
