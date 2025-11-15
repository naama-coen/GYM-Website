import DB from '../DB/DBConnection.js'

export async function getAllSubscriptionsM() {
    try {
        let querySql = 'SELECT * FROM subscriptions'
        const [subscriptions] = await DB.query(querySql);
        return subscriptions;
    } catch (err) {
        console.error("DB Error - getAllSubscriptionsM:", err);
        throw err;
    }
}


export async function getSubscriberByUserIDM(userId) {
    try {
        const querySql = `SELECT * FROM subscriptions WHERE user_id=?`
        const [subscriber] = await DB.query(querySql, [userId]);
        return subscriber;
    } catch (err) {
        console.error("DB Error - getSubscriberByUserIDM:", err);
        throw err;
    }
}

export async function createSubscriberM(userId, newSubscriber) {
    try {
        const querySql = `INSERT INTO subscriptions (user_id,membership_name,start_date,end_date,entries_left) VALUES(?,?,?,?,?)`
        const [subscriber] = await DB.query(querySql, [userId, newSubscriber.membership_name, newSubscriber.start_date, newSubscriber.end_date, newSubscriber.entries_left]);
        return subscriber;
    } catch (err) {
        console.error("DB Error - createSubscriberM:", err);
        throw err;
    }
}

export async function updateSubscriberM(id, updateSubscriber) {
    try {
        const querySql = `UPDATE subscriptions SET membership_name=? ,start_date=?, end_date=?, entries_left=? WHERE user_id=?`
        const [subscriber] = await DB.query(querySql, [updateSubscriber.membership_name, updateSubscriber.start_date, updateSubscriber.end_date, updateSubscriber.entries_left, id]);
        return subscriber;
    } catch (err) {
        console.error("DB Error - updateSubscriberM:", err);
        throw err;
    }
}

export async function deleteSubscriberM(id) {
    try {
        const querySql = `DELETE FROM subscriptions WHERE userId=?`
        const [result] = await DB.query(querySql, [id]);
        return result;
    } catch (err) {
        console.error("DB Error - deleteSubscriberM:", err);
        throw err;
    }
}






