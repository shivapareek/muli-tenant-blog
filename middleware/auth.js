function requireAuth(req, res, next) {
    if (req.session.userId && req.session.userTenant === req.tenant) {
        next();
    } else {
        // Redirect to login of current tenant
        res.redirect('/auth/login');
    }
}

function optionalAuth(req, res, next) {
    if (req.session.userId && req.session.userTenant === req.tenant) {
        req.isLoggedIn = true;
        req.currentUser = req.session.userId;
    } else {
        req.isLoggedIn = false;
    }
    next();
}

module.exports = { requireAuth, optionalAuth };