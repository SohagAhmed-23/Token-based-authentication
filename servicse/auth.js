
const jwt = require('jsonwebtoken');
const secret = 'sohag123456@12457!@#$%^&*';


class UserAuth {
  static setUser(user) {
   
  const uuid = jwt.sign({...user},secret,{ expiresIn: '1m' });
  
    return uuid;
  }

  static getUser(token) {
      const decoded = jwt.verify(token, secret);
    return decoded;
  }
}

module.exports = UserAuth;
