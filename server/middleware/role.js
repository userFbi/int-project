module.exports = (...roles) => {

    return (req, res, next) => {

        // CHECK ROLE
        if (!roles.includes(req.user.role)) {

            return res.status(403).json({
                success: false,
                message: "Access Denied"
            });
        }
        next();
    };
};