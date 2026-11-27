const foodsRepository = require('./foods.repository.js');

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
        throw new Error("Food not found");
    }

    return {
        updated: result.changedRows > 0,
        message: result.changedRows > 0
            ? "Food updated successfully"
            : "No changes detected"
    };
}


module.exports = {
    getFoods,
    updateFood,
};