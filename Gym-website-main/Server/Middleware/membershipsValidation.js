// membershipsValidation.js
import { body, param } from 'express-validator';

export const validateCreateMembership = [
  body('name')
    .notEmpty().withMessage('name is required')
    .isLength({ min: 2, max: 100 }).withMessage('name must be between 2 and 100 characters'),

  body('price')
    .notEmpty().withMessage('price is required')
    .isFloat({ gt: 0 }).withMessage('price must be a positive number'),

  body('duration_months')
    .optional()
    .isInt({ gt: 0 }).withMessage('duration_months must be a positive integer'),

  body('entry_limit')
    .optional()
    .isInt({ min: 0 }).withMessage('entry_limit must be a non-negative integer'),
];

export const validateUpdateMembership = [
  param('id')
    .isInt({ gt: 0 }).withMessage('id must be a positive integer'),

  body('name')
    .notEmpty().withMessage('name is required')
    .isLength({ min: 2, max: 100 }).withMessage('name must be between 2 and 100 characters'),

  body('price')
    .notEmpty().withMessage('price is required')
    .isFloat({ gt: 0 }).withMessage('price must be a positive number'),

  body('entry_limit')
    .optional()
    .isInt({ min: 0 }).withMessage('entry_limit must be a non-negative integer'),
];

export const validateDeleteMembership = [
  param('id')
    .isInt({ gt: 0 }).withMessage('id must be a positive integer'),
];

export const validateGetMembershipById = [
  param('id')
    .isInt({ gt: 0 }).withMessage('id must be a positive integer'),
];
