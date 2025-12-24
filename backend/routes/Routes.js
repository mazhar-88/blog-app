const express = require("express");
const { CreateBlog, GetBlog, EditBlog, DeleteBlog, SinglePost } = require("../controller/BlogController");
const { Register, Login } = require("../controller/Authentication");
const auth = require("../middleware/auth");
const { createComment, getCommentsByBlog } = require("../controller/CommentController");

const router = express.Router();

router.post("/post", auth, CreateBlog);
router.get("/post", GetBlog);
router.get("/single-post/:id", SinglePost);
router.put("/post/:id", auth, EditBlog);
router.delete("/post/:id", auth, DeleteBlog);

router.post("/comment", auth,createComment)
router.get("/comment/:blogId", getCommentsByBlog)

router.post("/register", Register);
router.post("/login", Login);

module.exports = router;