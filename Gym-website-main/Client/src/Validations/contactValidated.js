
export function validateFullName(fullName) {
    if (!fullName) return 'יש להזין שם מלא';
    if (fullName.length < 2 || fullName.length > 100)
        return 'השם המלא חייב להכיל בין 2 ל־100 תווים';
    if (!/^[a-zA-Z\u0590-\u05FF\s']+$/.test(fullName))
        return 'השם יכול להכיל רק אותיות ורווחים';
    return '';
}

export function validatePhoneNumber(phoneNumber) {
    if (!phoneNumber) return 'יש להזין מספר טלפון';
    if (!/^0(5\d|7[2-9])-?\d{7}$/.test(phoneNumber))
        return 'מספר הטלפון אינו תקין';
    return '';
}


export function validateAllFields(fullName, phoneNumber) {
    const errors = {};

    const nameError = validateFullName(fullName);
    if (nameError) errors.fullName = nameError;

    const phoneError = validatePhoneNumber(phoneNumber);
    if (phoneError) errors.phoneNumber = phoneError;

    if (Object.keys(errors).length > 0) {
        throw errors;
    }
}
