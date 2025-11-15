// roomsValidation.js
import { body, param } from 'express-validator';

export const validateCreateRoom = [
  body('name')
    .notEmpty().withMessage('Room name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Room name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z0-9\u0590-\u05FF\s]+$/).withMessage('Room name must contain only letters, numbers and spaces'),
];

export const validateUpdateRoom = [
  param('id')
    .isInt({ gt: 0 }).withMessage('Room ID must be a positive integer'),

  body('name')
    .notEmpty().withMessage('Room name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Room name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z0-9\u0590-\u05FF\s]+$/).withMessage('Room name must contain only letters, numbers and spaces'),
];

export const validateDeleteRoom = [
  param('id')
    .isInt({ gt: 0 }).withMessage('Room ID must be a positive integer'),
];
