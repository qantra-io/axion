const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: 'Too many requests from this IP, please try again later.',
});

// Authentication Middleware
exports.authenticate = (req, res, next) => {
    const token = req.header('Authorization')?.split(' ')[1];

    console.log("🔹 Incoming Token:", token);

    if (!token) return res.status(401).json({ error: "Access denied. No token provided." });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        console.log("Token Verified! User:", decoded);
        next();
    } catch (err) {
        console.error("Token Verification Failed:", err.message);
        res.status(400).json({ error: "Invalid token" });
    }
};

exports.authorize = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
};

exports.authorizeSchoolAdmin = (req, res, next) => {
    if (req.user.role === 'school_admin' && req.user.school !== req.params.schoolId) {
        return res.status(403).json({ error: "Access denied. You do not manage this school." });
    }
    next();
};