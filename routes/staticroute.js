const express = require('express');
const URL = require('../model/url');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const urls = await URL.find({});
    const newUrl = req.session.newUrl || null;
    req.session.newUrl = null;
    res.render('Home', { urls, newUrl: newUrl }); 
  } catch (error) {
    console.error(error);
    res.status(500).send('Internal Server Error');
  }
});



module.exports = router;
