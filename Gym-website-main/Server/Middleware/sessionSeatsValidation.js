// sessionSeatsValidation.js
import { body } from 'express-validator';

export const validateBookSeat = [
  body('sessionId')
    .notEmpty().withMessage('sessionId is required')
    .isInt({ gt: 0 }).withMessage('sessionId must be a positive integer'),

  body('seatNumber')
    .notEmpty().withMessage('seatNumber is required')
    .isInt({ gt: 0 }).withMessage('seatNumber must be a positive integer'),
];

export const validateUnBookSeat = [
  body('sessionId')
    .notEmpty().withMessage('sessionId is required')
    .isInt({ gt: 0 }).withMessage('sessionId must be a positive integer'),
];

export const validateSwitchSeat = [
  body('sessionId')
    .notEmpty().withMessage('sessionId is required')
    .isInt({ gt: 0 }).withMessage('sessionId must be a positive integer'),

  body('seatNumber')
    .notEmpty().withMessage('seatNumber is required')
    .isInt({ gt: 0 }).withMessage('seatNumber must be a positive integer'),
];
