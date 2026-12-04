const express = require('express');
const { mysqlPromise: pool } = require('../../config/db.js');
const { z } = require('zod');
const router = express.Router();
const validateFood = require("../../middlewares/foodValidation.js");
const { 
    updateFoodSchema,
    insertFoodSchema
 } = require('./foods.schema.js');

const foodsController = require('./foods.controller.js');

router.get('/', foodsController.getFoods);

router.put('/:foodID', validateFood(updateFoodSchema), foodsController.updateFood);

router.post('/', validateFood(insertFoodSchema), foodsController.insertFood);

module.exports = router;
