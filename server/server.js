import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/reactflowlab')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Connection error:', err));

// Schema for Flow data
const FlowSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nodes: { type: Array, required: true },
  edges: { type: Array, required: true },
  viewport: { type: Object, default: { x: 0, y: 0, zoom: 1 } }
}, { timestamps: true });

const Flow = mongoose.model('Flow', FlowSchema);

// Routes
// 1. Get flow by ID
app.get('/api/flow/:id', async (req, res) => {
  try {
    const flow = await Flow.findById(req.params.id);
    if (!flow) return res.status(404).json({ message: 'Flow not found' });
    res.json(flow);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. Save/Update flow
app.post('/api/flow', async (req, res) => {
  const { id, name, nodes, edges, viewport } = req.body;
  try {
    let flow;
    if (id) {
      flow = await Flow.findByIdAndUpdate(id, { name, nodes, edges, viewport }, { new: true });
    } else {
      flow = new Flow({ name, nodes, edges, viewport });
      await flow.save();
    }
    res.status(201).json(flow);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. Get all flows (for a list)
app.get('/api/flows', async (req, res) => {
  try {
    const flows = await Flow.find({}, 'name createdAt');
    res.json(flows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
