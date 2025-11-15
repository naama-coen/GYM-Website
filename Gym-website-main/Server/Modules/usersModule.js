import DB from '../DB/DBConnection.js'

export async function getAllUserM(page = 1, limit = 10, role = null) {
    try {
        const offset = (page - 1) * limit;
        let querySql = `SELECT * FROM users`;
        let countSql = `SELECT COUNT(*) AS totalCount FROM users`;
        const queryParams = [];
        const countParams = [];

        if (role) {
            querySql += ` WHERE role = ?`;
            countSql += ` WHERE role = ?`;
            queryParams.push(role);
            countParams.push(role);
        }

        querySql += ` ORDER BY role LIMIT ? OFFSET ?`;
        queryParams.push(limit, offset);

        const [users] = await DB.query(querySql, queryParams);
        const [countResult] = await DB.query(countSql,countParams);

        return {
            users: users,
            totalCount: countResult[0].totalCount
        };
    } catch (err) {
        console.error('DB error - getAllUserM:', err);
        throw err;
    }
}


export async function loginM(username, password) {
    try {
        const querySql = `SELECT id, username, name, email, phone, role
     FROM users u
     JOIN user_passwords up 
     ON u.id = up.user_id 
     WHERE username = ? AND hashed_password = ?`;
        const [rows] = await DB.query(querySql, [username, password]);
        return rows.length > 0 ? rows[0] : null;
    } catch (err) {
        console.error('DB error - loginM:', err);
        throw err;
    }
}

export async function registerM(userObj) {
    const conn = await DB.getConnection();
    try {
        await conn.beginTransaction();

        const [existingUsers] = await conn.query(
            'SELECT id FROM users WHERE username = ?',
            [userObj.username]
        );

        if (existingUsers.length > 0) {
            throw new Error('USERNAME_ALREADY_EXISTS');
        }

        const [result] = await conn.query(
            'INSERT INTO users (name, username, email, phone, role, health_form_path) VALUES (?, ?, ?, ?, ?, ?)',
            [userObj.name, userObj.username, userObj.email, userObj.phone, userObj.role, userObj.filePath]
        );

        const userId = result.insertId;

        await conn.query(
            'INSERT INTO user_passwords (user_id, hashed_password) VALUES (?, ?)',
            [userId, userObj.password]
        );

        await conn.commit();
        conn.release();

        return {
            insertId: userId,
            name: userObj.name,
            username: userObj.username,
            email: userObj.email,
            role: userObj.role,
            filePath: userObj.filePath
        };

    } catch (err) {
        await conn.rollback();
        conn.release();
        throw err;
    }
}

export async function updateUserM(userObj, id) {
    try {
        const querySql = `
        UPDATE users 
        SET name = ?, username = ?, email = ?, phone = ?
        WHERE id = ?`;
        const [result] = await DB.query(querySql, [userObj.name, userObj.username, userObj.email, userObj.phone, id]);
        return result;
    } catch (err) {
        console.error('DB error - updateUserM:', err);
        throw err;
    }
}





