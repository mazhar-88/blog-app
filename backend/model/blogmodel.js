const mongoose = require('mongoose');
const { Schema } = mongoose;

const blogSchema = new Schema({
    title: String,
    author: String,
    content: String,
    date: { type: Date, default: Date.now },
},{
    collection:'blogs-collection'
});

const blogmodel = mongoose.model('Blog', blogSchema);
module.exports = blogmodel;