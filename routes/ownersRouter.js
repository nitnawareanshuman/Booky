const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");

if (process.env.NODE_ENV === "development") {
    router.post("/create", async (req, res) => {

    })
}

router.get('/admin', (req, res) => {
    let success = req.flash("success");
    res.render("createproducts", { success });
})

module.exports = router;