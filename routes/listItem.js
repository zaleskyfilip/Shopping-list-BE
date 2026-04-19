const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const controller = require('../controllers/listItem');
const auth = require('../middleware/auth');
const { validate } = require('../middleware/validator');

const profiles = ['Authorities', 'Executives'];

router.post('/create', auth(profiles), [body('shoppingListId').notEmpty(), body('text').isString().notEmpty()], validate, controller.create);
router.put('/update', auth(profiles), [body('id').notEmpty()], validate, controller.update);
router.delete('/delete', auth(profiles), [body('id').notEmpty()], validate, controller.delete);

module.exports = router;