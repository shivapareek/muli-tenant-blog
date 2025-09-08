const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const Tenant = require('../models/Tenant');
const { requireAuth, optionalAuth } = require('../middleware/auth');

// Home page (no auth required)
router.get('/', optionalAuth, async (req, res) => {
      console.log('Host:', req.get('host'));
    console.log('Tenant detected:', req.tenant);
    try {
        const posts = await Post.find({ tenant: req.tenant });
         console.log('Posts found:', posts.length);
        console.log('Posts tenant filter:', req.tenant);
        const tenant = await Tenant.findOne({ subdomain: req.tenant });
        
        res.render('index', { 
            posts, 
            tenant: tenant || { settings: { title: 'My Blog' } },
            currentTenant: req.tenant,
            isLoggedIn: req.isLoggedIn
        });
    } catch (err) {
        res.status(500).send('Error loading blog');
    }
});

// Create post page (auth required)
router.get('/create', requireAuth, (req, res) => {
    res.render('create', { currentTenant: req.tenant });
});

// Create post (auth required)
router.post('/create', requireAuth, async (req, res) => {
    try {
        const post = new Post({
            title: req.body.title,
            content: req.body.content,
            author: req.body.author || 'Anonymous',
            tenant: req.tenant
        });
        await post.save();
        res.redirect('/');
    } catch (err) {
        res.status(500).send('Error creating post');
    }
});

// View single post (no auth required)
router.get('/post/:id', optionalAuth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post || post.tenant !== req.tenant) {
            return res.status(404).send('Post not found');
        }
        res.render('post', { 
            post, 
            currentTenant: req.tenant,
            isLoggedIn: req.isLoggedIn
        });
    } catch (err) {
        res.status(500).send('Error loading post');
    }
});

module.exports = router;