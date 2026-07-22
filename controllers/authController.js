const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { generateToken } = require("../utils/generateToken");

module.exports.registerUser = async (req, res) => {
    try {
        let { email, password, fullname } = req.body;

        let user = await userModel.findOne({email});
        if (user) return res.status(401).send("You already have an account, please login");

        bcrypt.genSalt(10, (err, salt) => {
            if (err) {
                return res.send(err.message);
            }

            bcrypt.hash(password, salt, async (err, hash) => {
                if (err) {
                    return res.send(err.message);
                }
                else {
                    let user = await userModel.create({
                        email,
                        password: hash,
                        fullname,
                    });
                    
                    let token = generateToken(user);
                    res.cookie("token", token);
                    
                    res.send("User Created Successfully");
                }
            });
        });

    } catch (err) {
        res.send(err.message);
    }
}

module.exports.loginUser = async (req, res) => {

    let {email, password} = req.body;

    let user = await userModel.findOne({email});
    if (!user) res.send("Email or Password is incorrect");

    bcrypt.compare(password, user.password, async (err, result) => {
        if (result) {
            let token = generateToken(user);
            res.cookie("token", token);

            return res.redirect("/shop");
        }
        else {
            req.flash("Error", "Email or Password is incorrect")
            return res.redirect("/");
        }
    })
}

module.exports.logout = (req, res) => {
    res.cookie("token", "");
    res.redirect("/");
}