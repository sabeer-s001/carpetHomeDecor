const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");

// Register
const registerUser = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({
            success: false,
            message: "Request body is missing",
        });
    }

    const { userName, email, password } = req.body;
    console.log("Registering user:", { userName, email, password: password ? "****" : "missing" });

    try {
        const checkUser = await User.findOne({ email });
        if (checkUser) {
            console.log("User already exists:", email);
            return res.json({
                success: false,
                message: "User already exists with this email! Please try again",
            });
        }

        const hashPassword = await bcrypt.hash(password, 12);
        console.log(`User registered: ${email}, Password hashed successfully`);
        const newUser = new User({
            userName,
            email,
            password: hashPassword,
        });

        await newUser.save();
        console.log("User saved successfully:", email);
        res.status(200).json({
            success: true,
            message: "Registration successful",
        });
    } catch (e) {
        console.error("Registration error:", e);
        res.status(500).json({
            success: false,
            message: "Some error occurred",
            error: e.message
        });
    }
};

// Login
const loginUser = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({
            success: false,
            message: "Request body is missing",
        });
    }

    const { email, password } = req.body;

    try {
        const checkUser = await User.findOne({ email });
        if (!checkUser)
            return res.json({
                success: false,
                message: "User doesn't exists! Please register first",
            });

        console.log(`Comparing password for user: ${email}`);
        const checkPasswordMatch = await bcrypt.compare(
            password,
            checkUser.password
        );
        console.log(`Password match result: ${checkPasswordMatch}`);
        if (!checkPasswordMatch)
            return res.json({
                success: false,
                message: "Incorrect password! Please try again",
            });

        const token = jwt.sign(
            {
                id: checkUser._id,
                role: checkUser.role,
                email: checkUser.email,
                userName: checkUser.userName,
            },
            process.env.CLIENT_SECRET_KEY,
            { expiresIn: "2d" }
        );


        console.log("Setting token cookie and sending response...");
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? 'none' : 'lax',
            maxAge: 2 * 24 * 60 * 60 * 1000 // 2 days
        }).json({
            success: true,
            message: "Logged in successfully",
            user: {
                email: checkUser.email,
                role: checkUser.role,
                id: checkUser._id,
                userName: checkUser.userName,
            },
        });
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occurred",
        });
    }
};

// Logout
const logoutUser = (req, res) => {
    res.clearCookie("token").json({
        success: true,
        message: "Logged out successfully!",
    });
};

// Auth middleware
const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token;
    console.log("Token from cookies:", token ? "Exists" : "Missing");

    if (!token)
        return res.status(401).json({
            success: false,
            message: "Unauthorised user!",
        });

    try {
        const decoded = jwt.verify(token, process.env.CLIENT_SECRET_KEY);
        req.user = decoded;
        next();
    } catch (error) {
        console.log("Token verification failed:", error.message);
        res.status(401).json({
            success: false,
            message: "Unauthorised user!",
        });
    }
};

module.exports = { registerUser, loginUser, logoutUser, authMiddleware };
