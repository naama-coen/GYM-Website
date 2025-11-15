import { body, param } from 'express-validator';

export const validateRegisterUser = [
  body('name')
    .notEmpty().withMessage('name is required')
    .isLength({ min: 3, max: 50 }).withMessage('name must be between 3 and 50 characters')
    .matches(/^[a-zA-Z\s\u0590-\u05FF]+$/).withMessage('name can contain only letters and spaces'),

  body('username')
    .notEmpty().withMessage('username is required')
    .isString().withMessage('username must be a string')
    .isLength({ min: 3, max: 30 }).withMessage('username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_.]+$/).withMessage('username can contain only letters, numbers, underscores and dots'),

  body('email')
    .notEmpty().withMessage('email is required')
    .isEmail().withMessage('valid email is required')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).withMessage('email format is invalid')
    .isLength({ min: 6, max: 100 }).withMessage('email must be between 6 and 100 characters')
    .custom((value) => {
      const allowedDomains = ['gmail.com', 'yahoo.com', 'walla.co.il'];
      const domain = value.split('@')[1];
      if (!allowedDomains.includes(domain)) {
        throw new Error('email domain is not allowed');
      }
      return true;
    }),

  body('phone')
    .notEmpty().withMessage('phone is required')
    .matches(/^0(5\d|7[2-9])-?\d{7}$/).withMessage('phone must be a valid Israeli phone number'),

  body('role')
    .notEmpty().withMessage('role is required')
    .isIn(['member', 'trainer', 'admin']).withMessage('role must be one of: member, trainer, or admin'),

  body('password')
    .isLength({ min: 8 }).withMessage('password must be at least 8 characters')
    .matches(/[a-zA-Z]/).withMessage('password must contain letters')
    .matches(/[0-9]/).withMessage('password must contain numbers')
    .not().isIn(['12345678', 'password', '123456789']).withMessage('password is too common'),
];

export const validateLoginUser = [
  body('username').trim()
    .isString().withMessage('username must be a string')
    .notEmpty().withMessage('username is required'),

  body('password').trim()
    .isString().withMessage('password must be a string')
    .notEmpty().withMessage('password is required'),
];

export const validateUpdateUser = [
  param('id')
    .isInt({ gt: 0 }).withMessage('id must be a positive integer'),

  body('name')
    .notEmpty().withMessage('name is required')
    .isLength({ min: 3, max: 50 }).withMessage('name must be between 3 and 50 characters')
    .matches(/^[a-zA-Z\s\u0590-\u05FF]+$/).withMessage('name can contain only letters and spaces'),

  body('username')
    .optional()
    .isString().withMessage('username must be a string')
    .isLength({ min: 3, max: 30 }).withMessage('username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_.]+$/).withMessage('username can contain only letters, numbers, underscores and dots'),

  body('email')
    .notEmpty().withMessage('email is required')
    .isEmail().withMessage('valid email is required')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).withMessage('email format is invalid')
    .isLength({ max: 100 }).withMessage('email must be at most 100 characters'),

  body('phone')
    .notEmpty().withMessage('phone is required')
    .matches(/^0(5\d|7[2-9])-?\d{7}$/).withMessage('phone must be a valid Israeli phone number'),
];
