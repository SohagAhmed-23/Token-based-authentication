const express = require('express');
const { handleCreateUrl, HnadleSingup,HandleLogin } = require('../controllers/url');

const router = express.Router();

router.post('/create',handleCreateUrl);
router.post('/signup', HnadleSingup);
router.post('/login',HandleLogin);

module.exports = router; 