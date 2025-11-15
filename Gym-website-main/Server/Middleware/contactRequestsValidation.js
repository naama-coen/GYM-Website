import { body, param, query } from 'express-validator';

export const validateCreateContactRequest = [
  body('fullName')
    .trim()
    .notEmpty().withMessage('Full name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Full name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\u0590-\u05FF\s']+$/).withMessage('Full name can contain only letters and spaces'),

  body('phoneNumber')
    .notEmpty().withMessage('Phone number is required')
    .matches(/^0(5\d|7[2-9])-?\d{7}$/).withMessage('Phone number must be a valid Israeli phone number')
];

export const validateUpdateContactRequest = [
  param('id')
    .isInt({ gt: 0 }).withMessage('ID must be a positive integer'),

  body('fullName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Full name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\u0590-\u05FF\s']+$/).withMessage('Full name can contain only letters and spaces')
];

export const validateDeleteContactRequest = [
  param('id')
    .isInt({ gt: 0 }).withMessage('ID must be a positive integer')
];

export const validateGetByPhone = [
  query('phone')
    .notEmpty().withMessage('Phone is required')
    .matches(/^0(5\d|7[2-9])-?\d{7}$/).withMessage('Phone must be a valid Israeli phone number')
];

export const validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1 }).withMessage('Limit must be a positive integer')
];
