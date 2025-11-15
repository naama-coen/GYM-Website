import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET || 'your_fallback_secret';

export function generateAccessToken(userInfo) {
    const { id, username, role } = userInfo;
    return jwt.sign({ id, username, role }, SECRET_KEY, { expiresIn: '2h' });
}

export function verifyToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader != undefined ? authHeader && authHeader.split(' ')[1] : null;
    if (!token) {
        return res.status(401).json({ success: false, message: 'Access denied' });
    }
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.userId = decoded.id;
        req.username = decoded.username;
        req.role = decoded.role;
        console.log("token "+req.userId, req.username, req.role)
        next();
    } catch (err) {
        res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }
}

export function isAdmin(req, res, next) {
    console.log("eq.role:", req.role);
    if (req.role != "admin") {
        return res.status(403).json({ error: 'Access denied' });
    }
    next();
}

