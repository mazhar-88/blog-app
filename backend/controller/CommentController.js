const Comment = require("../model/CommentModel");

async function createComment(req, res) {
  try {
    const { blogId, text, parentCommentId } = req.body;

    if (!blogId || !text) {
      return res.status(400).json({
        message: "blogId and text are required",
      });
    }

    const comment = await Comment.create({
      blogId,
      userId: req.user.id,
      text,
      parentCommentId: parentCommentId || null,
    });

    await comment.populate("userId", "name");

    res.status(201).json({
      message: "Comment added successfully",
      data: comment,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error });
  }
}


async function getCommentsByBlog(req, res) {
  try {
    const blogId = req.params.blogId;

    const comments = await Comment.find({ blogId })
      .populate("userId", "name")
      .sort({ createdAt: 1 });

    res.status(200).json({
      data: comments,
    });
  } catch (error) {
    res.status(500).json({ error });
  }
}

module.exports ={
    createComment,
    getCommentsByBlog
}