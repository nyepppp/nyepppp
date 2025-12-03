const Joi = require('joi');

const createUserSchema = Joi.object({
  uid: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().optional(),
  registrationTime: Joi.date().optional(),
  lastActiveTime: Joi.date().optional(),
});

const updateUserSchema = Joi.object({
  email: Joi.string().email().optional(),
  phone: Joi.string().optional(),
  lastActiveTime: Joi.date().optional(),
});

const freezeUserSchema = Joi.object({
  reason: Joi.string().optional(),
});

const validateCreateUser = (data) => {
  return createUserSchema.validate(data);
};

const validateUpdateUser = (data) => {
  return updateUserSchema.validate(data);
};

const validateFreezeUser = (data) => {
  return freezeUserSchema.validate(data);
};

module.exports = {
  validateCreateUser,
  validateUpdateUser,
  validateFreezeUser,
};
