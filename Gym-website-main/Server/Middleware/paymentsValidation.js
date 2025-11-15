// paymentsValidation.js
import { body, param } from 'express-validator';

export const validateCreatePayment = [
  body('amount')
    .notEmpty().withMessage('amount is required')
    .isFloat({ gt: 0 }).withMessage('amount must be a positive number'),

  body('payment_intent_id')
    .notEmpty().withMessage('payment_intent_id is required')
    .isString().withMessage('payment_intent_id must be a string'),

  body('status')
    .notEmpty().withMessage('status is required')
    .isIn(['succeeded', 'pending', 'failed']).withMessage('status must be one of: succeeded, pending, failed'),
];

export const validateUpdatePayment = [
  param('id')
    .isInt({ gt: 0 }).withMessage('id must be a positive integer'),

  body('amount')
    .notEmpty().withMessage('amount is required')
    .isFloat({ gt: 0 }).withMessage('amount must be a positive number'),

  body('payment_intent_id')
    .notEmpty().withMessage('payment_intent_id is required')
    .isString().withMessage('payment_intent_id must be a string'),

  body('status')
    .notEmpty().withMessage('status is required')
    .isIn(['succeeded', 'pending', 'failed']).withMessage('status must be one of: succeeded, pending, failed'),
];

export const validateDeletePayment = [
  param('id')
    .isInt({ gt: 0 }).withMessage('id must be a positive integer'),
];

export const validateGetPaymentById = [
  param('id')
    .isInt({ gt: 0 }).withMessage('id must be a positive integer'),
];
