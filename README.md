# 🌊 React Flow x Backend Lab

Welcome to the **React Flow x Backend** learning lab! As a MERN stack developer, you're ready to master Node-based UI manipulation. This lab will take you from the basics of dragging nodes to saving and fetching complex graph structures from your server.

## 📁 Project Structure
- **`/client`**: Vite-powered React app where the UI magic happens.
- **`/server`**: Node.js Express API to store and retrieve your graph data.

---

## 🚀 Getting Started

### Step 1: Client Setup (Already scaffolded)
Go to the client folder, install dependencies, and run:
```bash
cd client
npm install
npm run dev
```

### Step 2: Server Setup (Already scaffolded)
In another terminal, go to the server folder and run:
```bash
cd server
npm install
npm run dev
```

---

## 🏗️ The Learning Roadmap

### 1. The React Flow Basics
- [ ] Understand `initialNodes` and `initialEdges`.
- [ ] Implement `onNodesChange` and `onEdgesChange` using `useNodesState` and `useEdgesState`.
- [ ] Connect nodes using the `onConnect` callback.

### 2. Styling and Interaction
- [ ] Add the `<Background />`, `<Controls />`, and `<MiniMap />` components.
- [ ] Explore different line types (`step`, `smoothstep`, `simplebezier`).

### 3. Custom Nodes (Pro Level)
- [ ] Create a custom node in `client/src/components/CustomNode.jsx`.
- [ ] Pass custom data to nodes and update them dynamically.

### 4. Backend Integration
- **GET `/api/flows`**: Returns a list of all saved flows.
- **GET `/api/flow/:id`**: Returns a specific flow structure (nodes + edges).
- **POST `/api/flow`**: Saves or updates a flow. If `id` is provided, it updates; otherwise, it creates.

### 5. Data Flow (The "M" in MERN)
The flow data is stored in MongoDB like this:
```json
{
  "name": "My Flow",
  "nodes": [{"id": "1", "data": {"label": "Node 1"}, "position": {"x": 0, "y": 0}}],
  "edges": [{"id": "e1-2", "source": "1", "target": "2"}],
  "viewport": {"x": 0, "y": 0, "zoom": 1}
}
```

---

## 🛠️ Tech Stack Used
- **Frontend**: Vite + React + @xyflow/react (v12) + Axios
- **Backend**: Node.js + Express + Mongoose
- **Database**: MongoDB (Local by default: `mongodb://localhost:27017/reactflowlab`)

---

## 💡 Learning Exercises
1. **Dynamic Add**: Try to add a button on the UI that adds a new node to the flow.
2. **Custom Style**: Try to change the background color of a node when it's clicked.
3. **Persist Everything**: Try to save the flow automatically every 5 seconds (Auto-save feature).

Happy coding! 🌊✨
