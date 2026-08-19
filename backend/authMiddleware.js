const jwt = require("jsonwebtoken");

function authenticateOwner(req, res, next) {

    try {

        const authHeader =
            req.headers.authorization;

        console.log("Authorization header:", authHeader);

        // Check Authorization header
        if (!authHeader) {

            return res.status(401).json({
                message: "Authorization token missing"
            });

        }

        // Check Bearer format
        if (!authHeader.startsWith("Bearer ")) {

            return res.status(401).json({
                message: "Invalid authorization format"
            });

        }

        // Extract token
        const token =
            authHeader.split(" ")[1];

        console.log("Token received");

        // Verify token
        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );

        console.log(
            "Decoded token:",
            decoded
        );

        // Store user information
        req.user = decoded;

        next();

    }

    catch (error) {

        console.error(
            "JWT authentication error:",
            error.message
        );

        return res.status(403).json({

            message:
                "Invalid or expired token"

        });

    }

}

module.exports = authenticateOwner;