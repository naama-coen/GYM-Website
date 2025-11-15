// courseValidations.js

export function validateCourseName(name) {
    if (!name) return 'יש להזין שם שיעור';
    if (typeof name !== 'string') return 'שם חייב להיות מחרוזת';
    if (name.length <= 2 || name.length > 100) return 'השם חייב להכיל בין 2 ל־100 תווים';
    return '';
}

export function validateCourseDescription(description) {
    if (!description) return 'יש להזין תיאור';
    if (typeof description !== 'string') return 'התיאור חייב להיות מחרוזת';
    if (description.length < 5 || description.length > 500) return 'התיאור חייב להכיל בין 5 ל־500 תווים';
    return '';
}

export function validateCourseImage(file) {
    if (file == '') return 'יש לצרף תמונה';
    return '';
}

export function validatePaginationParams(limit, page) {
    const errors = {};
    if (limit !== undefined && (!Number.isInteger(limit) || limit < 1)) {
        errors.limit = 'המספר limit חייב להיות שלם וחיובי';
    }
    if (page !== undefined && (!Number.isInteger(page) || page < 1)) {
        errors.page = 'המספר page חייב להיות שלם וחיובי';
    }
    return errors;
}

export function validateCourseForm(name, description, image) {
    const errors = {};

    const nameError = validateCourseName(name);
    if (nameError) errors.name = nameError;

    const descError = validateCourseDescription(description);
    if (descError) errors.description = descError;

    const imageError = validateCourseImage(image);
    if (imageError) errors.image = imageError;

    if (Object.keys(errors).length > 0) throw errors;
}
