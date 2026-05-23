const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
const mongoose = require("mongoose")
async function registerUser(req, res) {

    try {
        const { username, email, password, role } = req.body

        const isuserAlreadyExist = await userModel.findOne({
            $or: [{ username }, { email }]
        })

        if (isuserAlreadyExist) {
            return res.status(409).json({
                message: "User with this username or email already exists."
            })
        }
        const hash = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            username,
            email,
            password: hash,
            role
        })


        const token = jwt.sign({
            id: user._id,
            role: user.role
        }, process.env.JWT_TOKEN, {
            expiresIn: "1d"
        }
        )

        const userForResponse = {
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        };

        return res
            .status(201)
            .cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' })
            .json({
                message: "User created successfully",
                user: userForResponse
            })
    } catch (error) {
        console.error("Error during user registration:", error);
        return res.status(500).json({ message: "An internal server error occurred." });
    }
}

async function loginUser(req, res) {

    const { username, email, password } = req.body;


    const user = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })

    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })
    }


    const isPasswordValid = await bcrypt.compare(password, user.password)


    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid credentials" })
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role,
    }, process.env.JWT_TOKEN)

    res.cookie("token", token)


    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
        }
    })




}



async function logout(req, res) {

 res.clearCookie("token")
    res.status(201).json({
        message: "Logot Successfull"
    })
}

module.exports = { registerUser, loginUser , logout}