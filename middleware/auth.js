const authMiddleware = (allowedProfiles) => {
    return (req, res, next) => {
        const userProfile = req.headers['x-user-profile'];

        if (!userProfile) {
            return res.status(401).json({ error: "Neautorizováno." });
        }

        if (!allowedProfiles.includes(userProfile)) {
            return res.status(403).json({ error: "Nedostatečná oprávnění pro tuto akci." });
        }

        req.userProfile = userProfile;
        next();
    };
};

module.exports = authMiddleware;