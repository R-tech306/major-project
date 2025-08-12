const express = require("express");
const router =  express.Router();

//Index Route
router.get("/", (req, res) => {
    res.send("GET for users");
});

// Show-users
router.get("/:id", (req, res) => {
   res.send("GET for user id");
});

 //Post-users
router.post("/", (req, res) => {
    res.send("POST for user");
});

//Delete- users
router.delete("/:id", (req, res) => {
    res.send("DELETE for user");
});

module.exports =  router;
