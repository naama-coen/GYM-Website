// coursesValidation.js
import { body, param, query } from 'express-validator';

export const validateGetAllCourses = [
    query('limit')
        .optional()
        .isInt({ min: 1 }).withMessage('limit must be a positive integer'),

    query('page')
        .optional()
        .isInt({ min: 1 }).withMessage('page must be a positive integer'),
];

export const validateGetCourseByID = [
    param('id')
        .isInt({ gt: 0 }).withMessage('course ID must be a positive integer'),
];

export const validateCreateCourse = [
    body('name')
        .notEmpty().withMessage('name is required')
        .isString().withMessage('name must be a string')
        .isLength({ min: 2, max: 100 }).withMessage('name must be between 2 and 100 characters'),

    body('description')
        .notEmpty().withMessage('description is required')
        .isString().withMessage('description must be a string')
        .isLength({ min: 5, max: 500 }).withMessage('description must be between 5 and 500 characters'),

    body('image')
        .custom((value, { req }) => {
            if (!req.file || !req.file.filename) {
                throw new Error('image is required');
            }
            return true;
        }),

];

export const validateUpdateCourse = [
    param('id')
        .isInt({ gt: 0 }).withMessage('course ID must be a positive integer'),

    body('name')
        .optional()
        .isString().withMessage('name must be a string')
        .isLength({ min: 2, max: 100 }).withMessage('name must be between 2 and 100 characters'),

    body('description')
        .optional()
        .isString().withMessage('description must be a string')
        .isLength({ min: 5, max: 500 }).withMessage('description must be between 5 and 500 characters'),
];

export const validateDeleteCourse = [
    param('id')
        .isInt({ gt: 0 }).withMessage('course ID must be a positive integer'),
];
