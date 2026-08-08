import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-antigravity';
const DATA_FILE = path.join(__dirname, 'users.json');

app.use(cors());
app.use(express.json());

// Helper to load users from file or init default
const loadUsers = () => {
  if (!fs.existsSync(DATA_FILE)) {
    // Seed initial admin/demo user
    const defaultUsers = [
      {
        id: '1',
        name: 'Demo User',
        email: 'demo@example.com',
        passwordHash: bcrypt.hashSync('123456', 10),
        role: 'Pro Member',
        createdAt: new Date().toISOString()
      }
    ];
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultUsers, null, 2));
    return defaultUsers;
  }
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const saveUsers = (users) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
};

const TASKS_FILE = path.join(__dirname, 'tasks.json');

const loadTasks = () => {
  if (!fs.existsSync(TASKS_FILE)) {
    const defaultTasks = [
      {
        id: 'task-1',
        userId: '1',
        title: 'Design Full-Stack Architecture',
        description: 'Set up Express server REST APIs and connect with React frontend state management.',
        category: 'Development',
        priority: 'High',
        status: 'Completed',
        dueDate: '2026-08-01',
        createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
      },
      {
        id: 'task-2',
        userId: '1',
        title: 'Implement JWT User Authentication',
        description: 'Secure passwords using bcrypt hashing and protect private routes with bearer tokens.',
        category: 'Security',
        priority: 'High',
        status: 'Completed',
        dueDate: '2026-08-03',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
      },
      {
        id: 'task-3',
        userId: '1',
        title: 'Build Interactive Dashboard Widgets',
        description: 'Create real-time responsive statistics UI with live polling and clean visual aesthetics.',
        category: 'Design',
        priority: 'Medium',
        status: 'In Progress',
        dueDate: '2026-08-05',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'task-4',
        userId: '1',
        title: 'Deploy to Cloud Infrastructure',
        description: 'Configure environment variables, production build scripts, and CI/CD automated pipeline.',
        category: 'DevOps',
        priority: 'Low',
        status: 'Pending',
        dueDate: '2026-08-10',
        createdAt: new Date().toISOString()
      }
    ];
    fs.writeFileSync(TASKS_FILE, JSON.stringify(defaultTasks, null, 2));
    return defaultTasks;
  }
  try {
    const data = fs.readFileSync(TASKS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const saveTasks = (tasks) => {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
};

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ message: 'Access token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

// API Routes

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString(), uptime: process.uptime() });
});

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const users = loadUsers();
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      passwordHash: hashedPassword,
      role: 'Member',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'User registered successfully!',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        createdAt: newUser.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration', error: error.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const users = loadUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful!',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during login', error: error.message });
  }
});

// Current User Profile
app.get('/api/auth/me', authenticateToken, (req, res) => {
  const users = loadUsers();
  const user = users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    }
  });
});

// Sample Public Stats Endpoint
app.get('/api/stats', (req, res) => {
  const users = loadUsers();
  res.json({
    totalUsers: users.length + 1240, // include demo baseline
    activeSessions: Math.floor(Math.random() * 50) + 180,
    apiRequestsToday: 48920,
    uptimePercentage: '99.98%'
  });
});

// Sample Features Endpoint
app.get('/api/features', (req, res) => {
  res.json([
    {
      id: 1,
      title: 'Full Stack Integration',
      description: 'Seamless communication between Express backend REST APIs and React frontend state.',
      icon: 'Zap'
    },
    {
      id: 2,
      title: 'JWT Authentication',
      description: 'Secure token-based authentication with bcrypt password hashing and persistence.',
      icon: 'ShieldCheck'
    },
    {
      id: 3,
      title: 'Modern UI & Aesthetics',
      description: 'Beautiful glassmorphism design, vibrant color gradients, and dynamic micro-animations.',
      icon: 'Palette'
    },
    {
      id: 4,
      title: 'Real-time Stats',
      description: 'Interactive dashboard widget updating live server metrics and user data.',
      icon: 'Activity'
    }
  ]);
});

// Tasks CRUD Endpoints
app.get('/api/tasks', (req, res) => {
  const tasks = loadTasks();
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  try {
    const { title, description, category, priority, dueDate, status } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Task title is required' });
    }

    const tasks = loadTasks();
    const newTask = {
      id: `task-${Date.now()}`,
      userId: req.user ? req.user.id : '1',
      title,
      description: description || '',
      category: category || 'General',
      priority: priority || 'Medium',
      status: status || 'Pending',
      dueDate: dueDate || new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    };

    tasks.unshift(newTask);
    saveTasks(tasks);

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create task', error: error.message });
  }
});

app.put('/api/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, priority, status, dueDate } = req.body;

    const tasks = loadTasks();
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
      return res.status(404).json({ message: 'Task not found' });
    }

    tasks[index] = {
      ...tasks[index],
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...(category !== undefined && { category }),
      ...(priority !== undefined && { priority }),
      ...(status !== undefined && { status }),
      ...(dueDate !== undefined && { dueDate }),
      updatedAt: new Date().toISOString()
    };

    saveTasks(tasks);
    res.json(tasks[index]);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update task', error: error.message });
  }
});

app.delete('/api/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    let tasks = loadTasks();
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== id);

    if (tasks.length === initialLength) {
      return res.status(404).json({ message: 'Task not found' });
    }

    saveTasks(tasks);
    res.json({ message: 'Task deleted successfully', id });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete task', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Express server running at http://localhost:${PORT}`);
});
