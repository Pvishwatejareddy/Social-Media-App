const router = require("express").Router();
const Post = require("../models/Post");

router.post("/", async (req, res) => {
    const post = new Post(req.body);
    await post.save();
    res.json(post);
});

router.get("/", async (req, res) => {
    const posts = await Post.find();
    res.json(posts);
});

router.put("/:id/like", async (req, res) => {
    const post = await Post.findById(req.params.id);
    post.likes += 1;
    await post.save();
    res.json(post);
});

module.exports = router;