const formatFood = (food) => {
    return {
        ...food,
        quantity: 0, // as quantity,
        total: 0, // as total
    };
};

module.exports = { formatFood };