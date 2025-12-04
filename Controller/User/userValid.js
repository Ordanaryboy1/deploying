const joi = require('joi');


const userSchema = joi.object({
id: joi.string().required(),
email: joi.string().required(),
password: joi.string().required(),



});




const validateSchema = (req, res, next) => {
    const {error} = userSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    // return res.send("Added Succesfully......")
    next()
}

module.exports = validateSchema;