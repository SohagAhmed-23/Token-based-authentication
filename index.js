const express = require('express');
const staticRoute = require('./routes/staticroute.js'); 
const urlRoutes = require('./routes/url.js');
const visitRoutes = require('./routes/visitUrl.js');
const session = require('express-session');
const cookieParser = require("cookie-parser");
const connectToMongo = require('./db/connection');
const checkValidation = require('./middleware/checkValidation.js');

const app = express();
const PORT = 8000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

app.use(session({
  secret: 'sohag',
  resave: false,
  saveUninitialized: true
}));


app.set('view engine', 'ejs');
app.set('views', 'views');


connectToMongo('mongodb://localhost:27017/Url-Shortner');

app.get('/signup', (req, res) => {
  res.render('signup');
});

app.get('/login', (req, res) => {
  res.render('login', { error: null });
});
app.use('/api/v1/url', urlRoutes);
app.use('/visit', visitRoutes);

app.use('/', checkValidation, staticRoute);



app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
