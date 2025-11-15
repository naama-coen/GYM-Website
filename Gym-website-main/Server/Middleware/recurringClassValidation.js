// recurringClassValidation.js
import { body, param } from 'express-validator';

export const validateRecurringClass = [
  body('classId')
    .notEmpty().withMessage('classId is required')
    .isInt({ gt: 0 }).withMessage('classId must be a positive integer'),

  body('trainerId')
    .notEmpty().withMessage('trainerId is required')
    .isInt({ gt: 0 }).withMessage('trainerId must be a positive integer'),

  body('roomId')
    .notEmpty().withMessage('roomId is required')
    .isInt({ gt: 0 }).withMessage('roomId must be a positive integer'),

  body('day_of_week')
    .notEmpty().withMessage('day_of_week is required')
    .isIn(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']).withMessage('Invalid day_of_week'),

  body('time')
    .notEmpty().withMessage('time is required')
    .matches(/^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/).withMessage('time must be in HH:mm or HH:mm:ss format'),

  body('max_participants')
    .notEmpty().withMessage('max_participants is required')
    .isInt({ gt: 0 }).withMessage('max_participants must be a positive integer'),
];

export const validateRecurringClassIdParam = [
  param('id')
    .isInt({ gt: 0 }).withMessage('id must be a positive integer'),
];
