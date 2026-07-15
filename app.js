const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const path = require('path');
const ownersRoute = require('./routes/ownersRouter');
const usersRoute = require('./routes/usersRouter');
const productsRoute = require('./routes/productsRouter');

const db = require('./config/mongoose-connection');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.use('/owners', ownersRoute);
app.use('/users', usersRoute);
app.use('/products', productsRoute);

app.listen(3000);