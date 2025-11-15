// validations.js
function validateName(name) {
    if (!name) return 'יש להזין שם';
    if (name.length <= 2 || name.length > 50) return 'השם חייב להכיל בין 2 ל־50 תווים';
    if (!/^[a-zA-Z\s\u0590-\u05FF]+$/.test(name)) return 'השם יכול להכיל רק אותיות ורווחים';
    return '';
}

 function validateUsername(username) {
    if (!username) return 'יש להזין שם משתמש';
    if (username.length < 3 || username.length > 30) return 'שם המשתמש חייב להכיל בין 3 ל־30 תווים';
    if (!/^[a-zA-Z0-9_.]+$/.test(username)) return 'שם המשתמש יכול להכיל רק אותיות, מספרים וקו תחתון';
    return '';
}

 function validateEmail(email) {
    if (!email) return 'יש להזין אימייל';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'יש להזין אימייל תקין';
    if (email.length < 6 || email.length > 100) return 'האימייל חייב להכיל בין 6 ל־100 תווים';
    return '';
}

function validatePhone(phone) {
    if (!phone) return 'יש להזין מספר טלפון';
    if (!/^0(5\d|7[2-9])-?\d{7}$/.test(phone)) return 'מספר הטלפון אינו תקין';
    return '';
}

 function validatePassword(password) {
    if (!password) return 'יש להזין סיסמה';
    if (password.length < 8) return 'הסיסמה חייבת להכיל לפחות 8 תווים';
    if (!/[a-zA-Z]/.test(password)) return 'הסיסמה חייבת להכיל לפחות אות אחת';
    if (!/[0-9]/.test(password)) return 'הסיסמה חייבת להכיל לפחות ספרה אחת';
    if (['12345678', 'password', '123456789'].includes(password)) return 'הסיסמה פופולרית מדי';
    return '';
}

 
 function validateUsernameLogin(username) {
    if (!username) return 'יש להזין שם משתמש';
    return '';
}

function validatePasswordLogin(password) {
    if (!password) return 'יש להזין סיסמה';
    return '';
}

export function validateAllFields(name, username, email, phone, password, isUpdate) {
    const errors = {};

    const nameError = validateName(name);
    if (nameError) errors.name = nameError;

    const usernameError = validateUsername(username);
    if (usernameError) errors.username = usernameError;

    const emailError = validateEmail(email);
    if (emailError) errors.email = emailError;

    const phoneError = validatePhone(phone);
    if (phoneError) errors.phone = phoneError;

    if (!isUpdate) {
        const passwordError = validatePassword(password);
        if (passwordError) errors.password = passwordError;
    }

    if (Object.keys(errors).length > 0) throw errors;
}


export function validateAllFieldsLogin(username, password) {
    const errors = {};

    const nameError = validateUsernameLogin(username);
    if (nameError) errors.username =nameError;

    const passwordError = validatePasswordLogin(password);
    if (passwordError) errors.password=passwordError;

    if (Object.keys(errors).length > 0) throw errors;
}