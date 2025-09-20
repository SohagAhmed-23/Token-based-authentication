const URL = require('../model/url');
const session = require('express-session');
const User = require('../model/user');
const UserAuth = require('../servicse/auth')



const handleCreateUrl = async (req, res) => {
  
  const { originalUrl } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ error: 'Original URL is required' });
  }

  try {
    
    let shortUrl;
    do {
      shortUrl = Math.random().toString(36).substring(2, 8);
    } while (await URL.findOne({ shortUrl }));

    const newUrl = new URL({ originalUrl, shortUrl });
    await newUrl.save();

    req.session.newUrl = `http://localhost:8000/visit/${shortUrl}`; 
    
    return res.redirect('/');
  } catch (error) {
    console.error("Error creating URL:", error);
    res.status(500).json({ error: 'Server error' });
  }
};

const visitUrl = async (req, res) => {
  const searchUrl = req.params.shorturl;

  if (!searchUrl) {
    return res.status(404).json({ msg: "Short URL not provided" });
  }

  try {
    const urlObject = await URL.findOne({ shortUrl: searchUrl });

    if (!urlObject) {
      return res.status(404).json({ msg: "Short URL not found" });
    }

    urlObject.visitHistory.push({
      timestamp: new Date(),
      ip: req.ip,
      userAgent: req.headers['user-agent']
    });

    await urlObject.save();

    return res.redirect(urlObject.originalUrl);
  } catch (error) {
    console.error("Error visiting URL:", error);
    return res.status(500).json({ msg: "Server error" });
  }
};

const HnadleSingup = async (req, res) => {
  const { email, Username, password } = req.body;

  try {
   const user = await User.create({ Username, email, password });
    const uuid = UserAuth.setUser(user);
    res.cookie('uuid',uuid);
    res.redirect('/'); 
  } catch (error) {
    console.error(error);
    return res.render('signup', { error: 'Registration failed.' });
  }
}

const HandleLogin = async (req,res) => {
  const {email,password} = req.body;
 
 try {
  if(!email || !password) {
  return res.render('login', {error:"Please enter email or Password"});
 }
  const user = await  User.findOne({email, password });
 
  if(!user) {
    return res.render('login', {error:"Invalid User"});
  }
   console.log("user",user);
 
 const uuid = UserAuth.setUser(user);
console.log(uuid);
 
 res.cookie('uuid',uuid);
 
    res.redirect('/'); 
 }
 catch (err) {
  return res.render('login', {error:"Invalid User"});
 }

}



module.exports = { handleCreateUrl, visitUrl,HnadleSingup ,HandleLogin};
