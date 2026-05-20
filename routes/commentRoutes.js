const router = require("express").Router();
const Comment = require("../models/Comment");

router.post("/", async (req, res) => {
    const comment = new Comment(req.body);
    await comment.save();
    res.json(comment);
});

router.get("/", async (req, res) => {
    const comments = await Comment.find();
    res.json(comments);
});

module.exports = router;