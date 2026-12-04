const { z } = require('zod');

const updateFoodSchema = z.object({
    foodID: z.number().int().positive(),
    foodName: z.string().min(3),
    foodStatus: z.number().min(0).max(1),
    foodDescription: z.string().min(10),
    foodPrice: z.number().positive(),
    categoryID: z.number().int().positive(),
});

const insertFoodSchema = z.object({
    foodName: z.string().min(3),
    foodDescription: z.string().min(10),
    foodPrice: z.number().positive(),
    categoryID: z.number().int().positive(),
});

module.exports = {
    updateFoodSchema,
    insertFoodSchema
}