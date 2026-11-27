const validate = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);
        console.log("validation result: ", result);

        if(!result.success){
            return res.status(400).json({
                message: "Validation Failed.",
                errors: result.error.flatten()
            });
        }

        req.body = result.data;

        next();
    };
}

module.exports = validate;