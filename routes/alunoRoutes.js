const express = require('express');
const router = express.Router();
const alunoController = require('../controllers/alunoController');

router.post('/', alunoController.create);
router.get('/', alunoController.findAll);

module.exports = router;