// routes/auth.js (new file)
const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const router = express.Router();

// Login page
router.get('/login', (req, res) => {
    res.render('login', { currentTenant: req.tenant });
});

// Login POST
// routes/auth.js mein login route mein add kar
router.post('/login', async (req, res) => {
    try {
        console.log('Original URL:', req.get('host'));
        console.log('Current tenant during login:', req.tenant);
        
        const user = await User.findOne({ 
            email: req.body.email, 
            tenant: req.tenant 
        });
        
        console.log('User tenant from DB:', user ? user.tenant : 'No user found');
        
        if (user && await bcrypt.compare(req.body.password, user.password)) {
            req.session.userId = user._id;
            req.session.userRole = user.role;
            req.session.userTenant = user.tenant;
            
            console.log('Session tenant set to:', req.session.userTenant);
            console.log('Redirecting to tenant:', req.tenant);
            
            // Simple redirect - same URL
            res.redirect('/');
        }
    } catch (err) {
        console.log('Login error:', err);
    }
});

// Register
router.get('/register', (req, res) => {
    res.render('register', { currentTenant: req.tenant });
});

router.post('/register', async (req, res) => {
    try {
        const user = new User({
            username: req.body.username,
            email: req.body.email,
            password: req.body.password, // Will be hashed by pre-save
            tenant: req.tenant
        });
        await user.save();
        res.redirect('/auth/login');
    } catch (err) {
        res.render('register', { error: 'Registration failed', currentTenant: req.tenant });
    }
});

// Add this in auth.js
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

module.exports = router;