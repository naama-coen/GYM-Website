import DB from '../DB/DBConnection.js'

export async function getAllPaymentsM(page = 1, limit = 10) {
    try {
        const offset = (page - 1) * limit;
        let querySql = `
        SELECT  
            payments.id,
            payments.user_id,
            users.name AS user_name,
            users.email,
            payments.amount,
            payments.payment_intent_id,
            payments.status,
            payments.created_at 
        FROM payments
        INNER JOIN users ON payments.user_id = users.id 
        ORDER BY payments.created_at DESC
        LIMIT ? OFFSET ?`

        let countSql = `SELECT COUNT(*) AS totalCount FROM payments`;

        const [payments] = await DB.query(querySql, [limit, offset]);
        const [countResult] = await DB.query(countSql);

        return {
            payments: payments,
            totalCount: countResult[0].totalCount
        };
    } catch (err) {
        console.error("DB Error - getAllPaymentsM:", err);
        throw new Error('FAILED_FETCH_PAYMENTS');
    }
}



export async function createPaymentM(userId, newPayment) {
    try {
        const querySql = `INSERT INTO payments (user_id,amount,payment_intent_id,status) VALUES(?,?,?,?)`
        const [payment] = await DB.query(querySql, [userId, newPayment.amount, newPayment.payment_intent_id, newPayment.status]);
        return payment;
    } catch (err) {
        console.error("DB Error - createPaymentM:", err);
        throw new Error('FAILED_CREATE_PAYMENT');
    }
}







