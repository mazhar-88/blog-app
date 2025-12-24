const mongoose = require('mongoose');
const blogmodel = require("../model/blogmodel");

async function CreateBlog(req, res) {
    try {
        const blogObj = {
            title: req.body.title,
            author: req.body.author,
            content: req.body.content,
            date: Date.now()
        }
        await blogmodel.create(blogObj);
        res.status(201).json({
            message: 'data save succcessfully',
            statuscode: 201
        });
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

async function GetBlog(req, res) {
    try {
        const response = await blogmodel.find({}).sort({ date: -1 });
        res.status(200).json({
            'data': response,
            'message': 'Data received Sucessfully'
        });
    } catch (error) {
        res.status(500).json({
            'err': error,
            'statusCode': 500
        });
    }
}

async function EditBlog(req, res) {
    try {
        const _id = req.params.id;

        const blog = await blogmodel.findById(_id);
        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        blog.title = req.body.title ?? blog.title;
        blog.author = req.body.author ?? blog.author;
        blog.content = req.body.content ?? blog.content;
        blog.date = Date.now();

        await blog.save();
        res.status(200).json({
            message: 'post update succcessfully',
            statuscode: 201
        });
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

async function DeleteBlog(req, res) {
    const _id = req.params.id;

    try {
        const blog = await blogmodel.findByIdAndDelete(_id);
        console.log(blog);
        res.status(200).json({
            data: "Record deleted Successfully",
            statuscode : 200
        });
    } catch (error) {
        res.status(500).json({
            'error': error
        });
    }
}

async function SinglePost(req, res) {
    try {
        const _id = req.params.id;

        const blog = await blogmodel.findById(_id);
        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }
        console.log('blog', blog)
        res.status(200).json({
            message: 'Single Post Feteched Succcessfully',
            statuscode: 200,
            data: blog
        });
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

module.exports = {
    CreateBlog,
    GetBlog,
    EditBlog,
    DeleteBlog,
    SinglePost
}