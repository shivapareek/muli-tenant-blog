// routes/main.js
const express = require('express');
const router = express.Router();
const Tenant = require('../models/Tenant');
const Post = require('../models/Post');

// Tenant resolution middleware
router.use(async (req, res, next) => {
  if (req.subdomain) {
    try {
      const tenant = await Tenant.findOne({ 
        subdomain: req.subdomain, 
        isActive: true 
      });
      
      if (!tenant) {
        return res.status(404).render('errors/tenant-not-found');
      }
      
      req.tenant = tenant;
      res.locals.tenant = tenant;
    } catch (error) {
      return res.status(500).render('errors/server-error');
    }
  }
  next();
});

// Home page - either main platform or tenant blog
router.get('/', async (req, res) => {
  if (req.tenant) {
    // Tenant blog homepage
    try {
      const posts = await Post.find({ 
        tenant: req.tenant._id, 
        status: 'published' 
      })
      .populate('author', 'username')
      .sort({ publishedAt: -1 })
      .limit(10);

      res.render('blog/home', { 
        posts,
        tenant: req.tenant
      });
    } catch (error) {
      res.status(500).render('errors/server-error');
    }
  } else {
    // Main platform homepage
    res.render('platform/home');
  }
});

// Blog post view
router.get('/post/:slug', async (req, res) => {
  if (!req.tenant) {
    return res.redirect('/');
  }

  try {
    const post = await Post.findOne({
      tenant: req.tenant._id,
      slug: req.params.slug,
      status: 'published'
    }).populate('author', 'username');

    if (!post) {
      return res.status(404).render('errors/post-not-found');
    }

    res.render('blog/post', { post });
  } catch (error) {
    res.status(500).render('errors/server-error');
  }
});

module.exports = router;