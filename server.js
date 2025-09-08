const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const app = express();
const MongoStore = require('connect-mongo');

// Database connection
mongoose.connect('mongodb://localhost:27017/multiblog');

// Middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(session({
    secret: 'your-secret',
    resave: false,
    saveUninitialized: false
}));

// Tenant detection middleware
app.use((req, res, next) => {
    const host = req.get('host');
     console.log('Full host:', host); // Debug line
    const subdomain = host.split('.')[0];
    console.log('Subdomain extracted:', subdomain); // Debug line
      if (subdomain === 'localhost:3000' || subdomain === 'www' || host === 'localhost:3000') {
        req.tenant = 'main';
    } else {
        req.tenant = subdomain;
    }
    
    console.log('Final tenant:', req.tenant); // Debug line
    next();
});

// Session configuration (existing code replace kar)
app.use(session({
    secret: process.env.SESSION_SECRET || 'your-secret-key',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI || 'mongodb://localhost:27017/multi-tenant-blog'
    }),
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60 * 24, // 24 hours
        domain: '.localhost' // ← Ye important line add kar
    }
}));

// Routes
app.use('/', require('./routes/blog'));
// Add this line
app.use('/auth', require('./routes/auth'));
app.listen(3000, () => {
    console.log('Server running on port 3000');
});