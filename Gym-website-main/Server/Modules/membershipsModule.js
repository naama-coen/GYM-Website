import DB from '../DB/DBConnection.js'

export async function getAllMembershipsM() {
    try {
        let querySql = 'SELECT * FROM memberships'
        const [memberships] = await DB.query(querySql);
        return memberships;
    } catch (err) {
        console.error('DB Error - getAllMembershipsM:', err);
        throw new Error('FAILED_FETCH_MEMBERSHIPS');
    }
}

export async function getMembershipByIDM(id) {
    try {
        const querySql = `SELECT * FROM memberships WHERE id=?`
        const [membership] = await DB.query(querySql, [id]);
        return membership;
    } catch (err) {
        console.error('DB Error - getMembershipByIDM:', err);
        throw err;
    }
}

export async function createMembershipM(newMembership) {
    try {
        const querySql = `INSERT INTO memberships (name,price,duration_months,entry_limit) VALUES(?,?,?,?)`
        const [membership] = await DB.query(querySql, [newMembership.name, newMembership.price, newMembership.duration_months, newMembership.entry_limit]);
        return membership;
    } catch (err) {
        console.error('DB Error - createMembershipM:', err);
        throw new Error('FAILED_CREATE_MEMBERSHIP');
    }
}

export async function updateMembershipM(id, updateMembership) {
    try {
        const querySql = `UPDATE memberships SET name=?, price=?, entry_limit=? WHERE id=?`
        const [membership] = await DB.query(querySql, [updateMembership.name, updateMembership.price, updateMembership.entry_limit, id]);
        return membership;
    } catch (err) {
        console.error('DB Error - updateMembershipM:', err);
        throw new Error('FAILED_UPDATE_MEMBERSHIP');
    }
}

export async function deleteMembershipM(id) {
    try {
        const querySql = `DELETE FROM memberships WHERE id=?`
        const [result] = await DB.query(querySql, [id]);
        return result;
    } catch (err) {
        console.error('DB Error - deleteMembershipM:', err);
        throw new Error('FAILED_DELETE_MEMBERSHIP');
    }
}






