const express = require("express");
const router = express.Router(); 

// Index route
router.get("/", (req, res) => {
    res.send("GET for posts");
});

//show route
router.get("/:id", (req , res) => {
    res.send("GET for post id ");
})

//Post route
router.post("/", (req, res) => {
    res.send("post for posts");
});

// Delete route
router.get("/:id", (req, res) => {
    res.send("Delete for posts");
});

module.exports = router;