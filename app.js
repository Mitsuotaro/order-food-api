require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.BASE_URL_PORT;
const cors = require('cors');
const errorHandler = require('./src/middlewares/errorHandler.js');

const settingsRoute = require('./src/routes/settingsRoute.js');
const menuRoute = require('./src/routes/menuRoute.js');
const orderRoute = require('./src/routes/orderRoute.js');

const foodsRoute = require('./src/modules/foods/foods.route.js');

app.use(cors({
    origin: `http://localhost:${port}`,
}));

app.use(express.json());



// app.use('/', settingsRoute);
// app.use('/', menuRoute);
app.use('/', orderRoute);

app.use('/foods', foodsRoute);

app.use(errorHandler);

app.listen(3000);