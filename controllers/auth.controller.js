const User = require("../models/user.model");
const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.JWT_SECRET || "secret";

// Register new user
app.post('/register', async (req, res) => {
  const { username, password } = req.body;

  try {
    const existing = await User.findOne({ username });
    if (existing) return res.status(400).json({ message: 'User already exists' });

    const newUser = new User({ username, password });
    await newUser.save();

    res.json({ message: 'User registered successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Registration error' });
  }
});

// Login
app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username }).select("+password");
            if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Create token
        const token = jwt.sign(
            {id: user.id,username: user.username}, 
            SECRET_KEY, 
            {expiresIn: '7d'}
        );

        // return token
        return res.json({token})
    } catch(err) {
        console.error(err);
        res.status(500).json({message: 'Login Error'})
    }
});

module.exports = {
  login,
  register
};