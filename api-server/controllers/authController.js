const jwt = require('jsonwebtoken');

// Move these to .env in production
// MOCK_EMAIL=admin@smartmess.com
// MOCK_PASSWORD=password123

const mockUsers = [
  {
    id: 1,
    name: 'Admin User',
    email: process.env.MOCK_EMAIL || 'admin@smartmess.com',
    password: process.env.MOCK_PASSWORD || 'password123'
  }
];

const login = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = mockUsers.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ error: 'Server configuration error: JWT_SECRET not set' });
    }

    const token = jwt.sign(
      { user_id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

const register = (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
    }

    const exists = mockUsers.find(u => u.email === email);
    if (exists) {
      return res.status(409).json({ error: 'An account with this email already exists' });
    }

    const newUser = {
      id: mockUsers.length + 1,
      name,
      email,
      password  // hash this with bcrypt in production
    };
    mockUsers.push(newUser);

    return res.status(201).json({
      message: 'Account created successfully',
      user: { id: newUser.id, name: newUser.name, email: newUser.email }
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { login, register };