const express = require('express');
const { visitUrl  } = require('../controllers/url');

const router = express.Router();

router.get('/:shorturl',visitUrl);

module.exports = router;