import { body, param } from 'express-validator';

export const validateCreateSubscription = [
  body('membership_name')
    .notEmpty().withMessage('membership_name is required')
    .isLength({ min: 2, max: 50 }).withMessage('membership_name must be between 2 and 50 characters'),

  body('start_date')
    .notEmpty().withMessage('start_date is required')
    .isISO8601().withMessage('start_date must be a valid date'),

  body().custom(body => {
    if (!body.end_date && (body.entries_left === null || body.entries_left === undefined)) {
      throw new Error('either end_date or entries_left is required');
    }
    return true;
  }),

  body('end_date')
    .if(body('end_date').exists({ checkFalsy: true }))
    .isISO8601().withMessage('end_date must be a valid date'),

  body('entries_left')
    .if((value, { req }) => value !== undefined && value !== null)
    .isInt({ min: 0 }).withMessage('entries_left must be a non-negative integer'),
];

export const validateUpdateSubscription = [
  body('membership_name')
    .notEmpty().withMessage('membership_name is required')
    .isLength({ min: 2, max: 50 }).withMessage('membership_name must be between 2 and 50 characters'),

  body('start_date')
    .notEmpty().withMessage('start_date is required')
    .isISO8601().withMessage('start_date must be a valid date'),

  body().custom(body => {
    if (!body.end_date && (body.entries_left === null || body.entries_left === undefined)) {
      throw new Error('either end_date or entries_left is required');
    }
    return true;
  }),

  body('end_date')
    .if(body('end_date').exists({ checkFalsy: true }))
    .isISO8601().withMessage('end_date must be a valid date'),

  body('entries_left')
    .if((value, { req }) => value !== undefined && value !== null)
    .isInt({ min: 0 }).withMessage('entries_left must be a non-negative integer'),
];

export const validateSubscriptionIdParam = [
  param('id')
    .isInt({ gt: 0 }).withMessage('ID must be a positive integer'),
];

export const validateUserIdParam = [
  param('userId')
    .isInt({ gt: 0 }).withMessage('user ID must be a positive integer'),
];
