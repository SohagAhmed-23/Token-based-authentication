const UserAuth = require('../servicse/auth'); 

function checkValidation(req, res, next) {
  const uuid = req.cookies.uuid;
 
  if (!uuid) {
     console.log("dj",uuid)
    return res.redirect('/login');
  }
  try {
    const user = UserAuth.getUser(uuid);
    console.log("userch:", user);
    if (!user) {
      return res.redirect('/login'); 
    }
    next();
  } catch (err) {
    console.error("Auth check error:", err);
    return res.redirect('/login'); 
  }
}

module.exports = checkValidation