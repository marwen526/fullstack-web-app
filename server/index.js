import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, title: 'Learn React', done: false },
  { id: 2, title: 'Build Node API', done: true }
];

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const task = { id: Date.now(), title: req.body.title, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.put('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.map(task => task.id === id ? { ...task, ...req.body } : task);
  res.json(tasks.find(task => task.id === id));
});

app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.filter(task => task.id !== id);
  res.status(204).end();
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
