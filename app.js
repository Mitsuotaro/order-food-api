require('dotenv').config();
const express = require('express');
const app = express();
const urlPort = process.env.BASE_URL_PORT;
const port = process.env.PORT;
const cors = require('cors');
const errorHandler = require('./src/middlewares/errorHandler.js');

const settingsRoute = require('./src/routes/settingsRoute.js');
const menuRoute = require('./src/routes/menuRoute.js');
const orderRoute = require('./src/routes/orderRoute.js');

const foodsRoute = require('./src/modules/foods/foods.route.js');

app.use(cors({
    origin: `http://localhost:${urlPort}`,
}));

app.use(express.json());

// app.use('/', settingsRoute);
// app.use('/', menuRoute);
app.use('/', orderRoute);

app.use('/foods', foodsRoute);

app.listen(port, () => {
    console.log(`server running on port ${port}`)
})
