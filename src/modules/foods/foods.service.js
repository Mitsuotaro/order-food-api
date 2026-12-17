const foodsRepository = require('./foods.repository.js');
const AppError = require('../../utils/AppError.js');

const getFoods = async(filters) => {
    const foods = await foodsRepository.getFoods(filters);

    const formatted = foods.map((food) => {
        return {
            ...food,
        }
    });

    // 0 as quantity,
    // 0 as total
    
    return formatted;
}

const updateFood = async(payload, connection) => {
    const currentFoodData = await foodsRepository.getFoodByID(payload.foodID);

    const hasChangedPrice = Number(currentFoodData.foodPrice) !== payload.foodPrice;
    if(hasChangedPrice){
        await foodsRepository.updateFoodPrice(payload, connection);
    }

    const result = await foodsRepository.updateFood(payload, connection);

    if (result.affectedRows === 0) {
        throw new AppError("Food not found", 404);
    }

    return {
        updated: result.changedRows > 0,
        message: result.changedRows > 0
            ? "Food updated successfully"
            : "No changes detected"
    };
}

const insertFood = async(payload, connection) => {
    const isExistingFood = await foodsRepository.getFoodByName(payload.foodName, connection);

    if(isExistingFood){
        throw new AppError("Food is already existing", 409);
    }

    const result = await foodsRepository.insertFood(payload, connection);

    return {
        inserted: result.affectedRows === 1,
        message: "Successfully inserted new food",
    };
}


module.exports = {
    getFoods,
    updateFood,
    insertFood
};