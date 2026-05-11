const jwt = require("jsonwebtoken");

module.exports = async (req, res, next) => {

    try {

        const token = req.headers.authorization;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token not found"
            });
        }

        const verifyToken = jwt.verify(
            token,
            "SECRET_KEY"
        );

        req.user = verifyToken;

        next();

    } catch (error) {

        res.status(401).json({
            success: false,
            message: "Invalid token"
        });

    }

};

