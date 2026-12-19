const foodsService = require('./foods.service.js');
const foodResource = require('./foods.resource.js');
const { mysqlPromise: pool } = require('../../config/db.js');

const getFoods = async(req, res, next) => {
    try {
        const filters = {
            categoryID: req.query.categoryID,
            search: req.query.search,
        };

        const foods = await foodsService.getFoods(filters);

        return res.status(200).json({
            data: foods.map(foodResource.formatFood)
        });
    } catch (error) {
        console.error("An error occurred on getFoods: ", error);
        next(error);
    }
};

const updateFood = async(req, res, next) => {
    let connection;
    try {
        const payload = {
            foodID: req.params.foodID,
            foodName: req.body.foodName,
            foodStatus: req.body.foodStatus,
            foodDescription: req.body.foodDescription,
            foodPrice: req.body.foodPrice,
            categoryID: req.body.categoryID,
        };

        connection = await pool.getConnection();

        await connection.beginTransaction();
        
        const updatedFood = await foodsService.updateFood(payload, connection);

        await connection.commit();
        return res.status(200).json({
            data: updatedFood,
        });
    } catch (error) {
        if(connection) await connection.rollback();
        next(error);
    } finally {
        if(connection) await connection.release();
    }
}

const insertFood = async(req, res, next) => {
    let connection;
    try {
        const payload = {
            foodName: req.body.foodName,
            foodDescription: req.body.foodDescription,
            foodPrice: req.body.foodPrice,
            categoryID: req.body.categoryID,
        };

        connection = await pool.getConnection();

        await connection.beginTransaction();

        const result = await foodsService.insertFood(payload, connection);

        await connection.commit();
        return res.status(200).json({
            data: result,
        });
    } catch (error) {
        if(connection) await connection.rollback();
        next(error);
    } finally {
        if(connection) await connection.release();
    }
}

module.exports = {
    getFoods,
    updateFood,
    insertFood
};