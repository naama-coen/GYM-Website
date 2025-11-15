import DB from '../DB/DBConnection.js';

export async function getAllContactRequestM(page = 1, limit = 10) {
    try {
        const offset = (page - 1) * limit;
        let querySql = 'SELECT * FROM contact_requests ORDER BY created_at DESC LIMIT ? OFFSET ?';
        let countSql = 'SELECT COUNT(*) AS totalCount FROM contact_requests';

        const [contact_requests] = await DB.query(querySql, [limit, offset]);
        const [countResult] = await DB.query(countSql);

        return {
            messages: contact_requests,
            totalCount: countResult[0].totalCount
        };
    } catch (err) {
        console.error("DB Error - getAllContactRequestM:", err);
        throw new Error('FAILED_FETCH_CONTACT_REQUESTS');
    }
}

export async function getContactRequestByPhoneM(phone) {
    try {
        const querySql = 'SELECT * FROM contact_requests WHERE phone_number = ?';
        const [result] = await DB.query(querySql, [phone]);
        return result;
    } catch (err) {
        console.error("DB Error - getContactRequestByPhoneM:", err);
        throw new Error('FAILED_FETCH_CONTACT_BY_PHONE');
    }
}

export async function createContactRequestM(newContactRequest) {
    try {
        const querySql = `
            INSERT INTO contact_requests (full_name, phone_number)
            VALUES (?, ?)
            ON DUPLICATE KEY UPDATE full_name = VALUES(full_name)
        `;
        const [result] = await DB.query(querySql, [newContactRequest.fullName, newContactRequest.phoneNumber]);
        return result;
    } catch (err) {
        console.error("DB Error - createContactRequestM:", err);
        throw new Error('FAILED_CREATE_CONTACT_REQUEST');
    }
}



export async function deleteContactRequestM(id) {
    try {
        const querySql = 'DELETE FROM contact_requests WHERE id = ?';
        const [result] = await DB.query(querySql, [id]);
        return result;
    } catch (err) {
        console.error("DB Error - deleteContactRequestM:", err);
        throw new Error('FAILED_DELETE_CONTACT_REQUEST');
    }
}
