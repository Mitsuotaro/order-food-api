const { mysqlPromise: pool } = require('../../config/db.js');

async function getFoods(){
    const [ rows ] = await pool.query(`
            SELECT 
                f.id AS foodID,
                f.name as foodName,
                f.price as foodPrice,
                f.description as foodDescription,
                f.category_id as categoryID,
                f.status as foodStatus,
                fc.description AS categoryDescription

            FROM foods f
            INNER JOIN food_category fc ON fc.id = f.category_id
            
            WHERE f.status = ?
        `, [
            1
        ]);

    return rows;
};

async function getFoodByID(foodID, connection = pool){
    const [ rows ] = await connection.query(`
            SELECT 
                f.id AS foodID,
                f.name as foodName,
                f.price as foodPrice,
                f.description as foodDescription,
                f.category_id as categoryID,
                f.status as foodStatus,
                fc.description AS categoryDescription

            FROM foods f
            INNER JOIN food_category fc ON fc.id = f.category_id
            
            WHERE f.status = ?
                AND f.id = ?
        `, [
            1,
            foodID
        ]);

    return rows[0];
};

async function updateFood(payload, connection){
    const [ result ] = await connection.query(`
        UPDATE foods
            SET 
                name = ?,
                description = ?,
                category_id = ?,
                status = ?,
                price = ?

            WHERE id = ?
    `, [
        payload.foodName,
        payload.foodDescription,
        payload.categoryID,
        payload.foodStatus,
        payload.foodPrice,
        payload.foodID
    ]);

    return result;
}

async function updateFoodPrice(payload, connection){
    const [ result ] = await connection.query(`
        INSERT INTO food_price
            (price, food_id, created_date_time, created_by_id, status)
        
        VALUES
            (?, ?, ?, ?, ?)
    `, [
        payload.foodPrice,
        payload.foodID,
        new Date(),
        1,
        1,
    ]);

    return result;
}

async function insertFood(payload, connection){
    const [ result ] = await connection.query(`
            INSERT INTO foods
                (name, description, category_id, created_by_id, created_date_time, status, price)
            
            VALUES
                (?, ?, ?, ?, ?, ?, ?)
    `, [
        payload.foodName,
        payload.foodDescription,
        payload.categoryID,
        1,
        new Date(),
        1,
        payload.foodPrice
    ]);

    return result;
}

async function getFoodByName(foodName, connection){
    const [ result ] = await connection.query(`
            SELECT * FROM foods WHERE name = ?
    `, [
        foodName
    ]);

    return result[0];
}

module.exports = {
    getFoods,
    updateFood,
    getFoodByID,
    updateFoodPrice,
    insertFood,
    getFoodByName,
}

// export const findAll = async ({
//     categoryID,
//     minPrice,
//     maxPrice,
//     search
// }) => {
//     let sql = `
//         SELECT f.*
//         FROM foods AS f
//         WHERE 1 = 1
//     `;

//     const params = [];

//     // Filter by category
//     if (categoryID !== undefined) {
//         sql += ` AND f.category_id = ?`;
//         params.push(categoryID);
//     }

//     // Search by food name
//     if (search) {
//         sql += ` AND f.name LIKE ?`;
//         params.push(`%${search}%`);
//     }

//     // Filter by price
//     if (
//         minPrice !== undefined ||
//         maxPrice !== undefined
//     ) {
//         sql += `
//             AND EXISTS (
//                 SELECT 1
//                 FROM food_price AS fp
//                 WHERE fp.food_id = f.id
//         `;

//         if (minPrice !== undefined) {
//             sql += ` AND fp.price >= ?`;
//             params.push(minPrice);
//         }

//         if (maxPrice !== undefined) {
//             sql += ` AND fp.price <= ?`;
//             params.push(maxPrice);
//         }

//         sql += ` )`;
//     }

//     const [rows] = await pool.query(sql, params);

//     return rows;
// };

