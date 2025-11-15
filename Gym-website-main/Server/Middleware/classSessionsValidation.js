// classSessionsValidation.js
import { body, param, query } from 'express-validator';

export const validateGetAllClassSessions = [
  query('limit')
    .optional()
    .isInt({ min: 1 }).withMessage('limit must be a positive integer'),

  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('page must be a positive integer'),
];

export const validateGetClassSessionByID = [
  param('id')
    .isInt({ gt: 0 }).withMessage('session ID must be a positive integer'),
];

export const validateCreateClassSession = [
  body('classId')
    .notEmpty().withMessage('classId is required')
    .isInt({ gt: 0 }).withMessage('classId must be a positive integer'),

  body('trainerId')
    .notEmpty().withMessage('trainerId is required')
    .isInt({ gt: 0 }).withMessage('trainerId must be a positive integer'),

  body('roomId')
    .notEmpty().withMessage('roomId is required')
    .isInt({ gt: 0 }).withMessage('roomId must be a positive integer'),

  body('date_time')
    .notEmpty().withMessage('date_time is required')
    .isISO8601().withMessage('date_time must be a valid ISO 8601 datetime'),

  body('max_participants')
    .notEmpty().withMessage('max_participants is required')
    .isInt({ min: 1 }).withMessage('max_participants must be at least 1'),
];

export const validateUpdateClassSession = [
  param('id')
    .isInt({ gt: 0 }).withMessage('session ID must be a positive integer'),

  body('classId')
    .optional()
    .isInt({ gt: 0 }).withMessage('classId must be a positive integer'),

  body('trainerId')
    .optional()
    .isInt({ gt: 0 }).withMessage('trainerId must be a positive integer'),

  body('roomId')
    .optional()
    .isInt({ gt: 0 }).withMessage('roomId must be a positive integer'),

  body('date_time')
    .optional()
    .isISO8601().withMessage('date_time must be a valid ISO 8601 datetime'),

  body('max_participants')
    .optional()
    .isInt({ min: 1 }).withMessage('max_participants must be at least 1'),
];

export const validateDeleteClassSession = [
  param('id')
    .isInt({ gt: 0 }).withMessage('session ID must be a positive integer'),
];
