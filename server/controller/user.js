const USER = require("../model/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        // FIND USER
        const user = await USER.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }

        // CHECK PASSWORD
        const checkPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!checkPassword) {
            return res.status(400).json({
                success: false,
                message: "Invalid password"
            });
        }

        // CREATE TOKEN
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        // REMOVE PASSWORD
        const userData = {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        };

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: userData
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Login failed",
            error: error.message
        });

    }
};

exports.createUser = async (req, res) => {
    try {

        const data = req.body;

        // HASH PASSWORD
        const hashedPassword = await bcrypt.hash(data.password, 10);

        // REPLACE ORIGINAL PASSWORD
        data.password = hashedPassword;

        // CREATE USER
        const user = await USER.create(data);

        res.status(200).json({
            success: true,
            message: "User created successfully",
            data: user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error creating user",
            error: error.message
        });

    }
}

exports.viewUser = async (req, res) => {
    try {
        const data = await USER.find();
        res.status(200).json({
            success: true,
            message: "User data retrieved successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error retrieving user data",
            error: error.message
        });
    }
}

exports.updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const user = await USER.findByIdAndUpdate(id, data, { new: true });
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error updating user",
            error: error.message
        });
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await USER.findByIdAndDelete(id);
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting user",
            error: error.message
        });
    }
}