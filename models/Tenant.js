const mongoose = require('mongoose');

const tenantSchema = new mongoose.Schema({
    name: String,
    subdomain: { type: String, unique: true },
    domain: String,
    settings: {
        title: String,
        description: String,
        theme: { type: String, default: 'default' }
    }
});

module.exports = mongoose.model('Tenant', tenantSchema);