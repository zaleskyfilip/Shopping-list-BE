const express = require('express');
const { body, query } = require('express-validator');
const router = express.Router();
const controller = require('../controllers/shoppingList');
const auth = require('../middleware/auth');
const { validate } = require('../middleware/validator');

const profiles = ['Authorities', 'Executives'];

router.post('/create', auth(profiles), [body('name').isString().notEmpty()], validate, controller.create);
router.get('/list', auth(profiles), controller.list);
router.get('/get', auth(profiles), [query('id').notEmpty()], validate, controller.get);
router.delete('/delete', auth(profiles), [body('id').notEmpty()], validate, controller.delete);
router.post('/addMember', auth(profiles), [body('id').notEmpty(), body('memberId').notEmpty()], validate, controller.addMember);
router.post('/removeMember', auth(profiles), [body('id').notEmpty(), body('memberId').notEmpty()], validate, controller.removeMember);

module.exports = router;