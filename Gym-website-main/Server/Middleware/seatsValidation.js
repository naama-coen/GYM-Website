// seatsValidation.js
import { body } from 'express-validator';

export const validateCreateSeat = [
  body('seat_number')
    .notEmpty().withMessage('seat_number is required')
    .isInt({ gt: 0 }).withMessage('seat_number must be a positive integer'),

  body('room_id')
    .notEmpty().withMessage('room_id is required')
    .isInt({ gt: 0 }).withMessage('room_id must be a positive integer'),
];
