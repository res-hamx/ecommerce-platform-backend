const {body, validationResult} = require('express-validator')

const registerValidation = [
    //this basically acts an an array of middlewares

    body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is Required"),

    body("email")
        .trim()
        .isEmail()
        .withMessage("Please provide a valid email address"),

    body("password")
        .trim()
        .notEmpty()
        .withMessage("Password can not be empty")
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters")

        .matches(/[A-Z]/)
        .withMessage("Password must contain an uppercase letter")

        .matches(/[a-z]/)
        .withMessage("Password must contain a lowercase letter")

        .matches(/[0-9]/)
        .withMessage("Password must contain a number")

        .matches(/[^A-Za-z0-9]/)
        .withMessage("Password must contain a special character")
];








function validationResultHandler(req,res,next){
    const errors = validationResult(req)

    if(!errors.isEmpty()){
        return res.status(400).json({
            message: "Validation Failed",
            errors: errors.array()
        })
    }

    next();
}

module.exports = {
    registerValidation,
    validationResultHandler
}