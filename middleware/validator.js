const { validationResult } = require('express-validator');

exports.validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            errorMap: errors.array(), 
            receivedData: req.method === 'GET' ? req.query : req.body 
        });
    }
    next();
};