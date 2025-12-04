
const Joi = require("joi");

const employeeSchema = Joi.object({
    id: Joi.string().required(),
    name: Joi.string().required(),
    contact: Joi.string().required()
    // image: Joi.string().required()
});


const validateSchema = (req, res, next) => {
    const {error} = employeeSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    // return res.send("Added Succesfully......")
    next()
}



module.exports =  validateSchema;
