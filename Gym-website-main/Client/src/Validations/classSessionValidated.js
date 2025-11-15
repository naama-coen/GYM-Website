export function validateMaxParticipants(value) {
    if (!value) return 'יש להזין כמות משתתפים';
    if (!/^\d+$/.test(value)) return 'כמות משתתפים חייבת להיות מספר שלם';
    const intValue = parseInt(value, 10);
    if (intValue < 1) return 'כמות משתתפים חייבת להיות לפחות 1';
    return '';
}

export function validateDate(value) {
    if (!value) return 'יש להזין תאריך';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'פורמט תאריך לא תקין (YYYY-MM-DD)';
    return '';
}

export function validateTime(value) {
    if (!value) return 'יש להזין שעה';
    if (!/^\d{2}:\d{2}$/.test(value)) return 'פורמט שעה לא תקין (HH:MM)';
    return '';
}

export function validateSelectField(value, fieldName) {
    if (!value) return `יש לבחור ${fieldName}`;
    return '';
}

export function validateSessionFields(max_participants, time, classId, trainerId, roomId, day, date, isRecurring) {
    const errors = {};

    const maxError = validateMaxParticipants(max_participants);
    if (maxError) errors.max_participants = maxError;

    if (!isRecurring) {
        const dateError = validateDate(date);
        if (dateError) errors.date = dateError;
    }


    const timeError = validateTime(time);
    if (timeError) errors.time = timeError;

    const classIdError = validateSelectField(classId, 'קורס');
    if (classIdError) errors.classId = classIdError;

    const trainerIdError = validateSelectField(trainerId, 'מאמן');
    if (trainerIdError) errors.trainerId = trainerIdError;

    const roomIdError = validateSelectField(roomId, 'חדר');
    if (roomIdError) errors.roomId = roomIdError;

    if (isRecurring) {
        const dayError = validateSelectField(day, 'יום');
        if (dayError) errors.day = dayError;
    }

    if (Object.keys(errors).length > 0) throw errors;
}

