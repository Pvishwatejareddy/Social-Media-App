const router = require("express").Router();
const User = require("../models/User");

router.post("/", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.json(user);
});

router.get("/", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

router.put("/:id/follow", async (req, res) => {
    const user = await User.findById(req.params.id);
    user.followers += 1;
    await user.save();
    res.json(user);
});

module.exports = router;