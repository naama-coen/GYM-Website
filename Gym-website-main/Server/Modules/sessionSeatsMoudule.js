import DB from '../DB/DBConnection.js'

export const getAllSeatsBySessionIdM = async (id) => {
  try {
    const [rows] = await DB.query(`
      SELECT seat_number, status, user_id
      FROM session_seats
      WHERE session_id = ?;
    `, [id]);
    return rows;
  } catch (err) {
    console.error('DB Error - getAllSeatsBySessionIdM:', err);
    throw err;
  }
};

export const getUserSeatM = async (sessionId, userId) => {
  try {
    const [rows] = await DB.query(`
      SELECT seat_number, status, user_id
      FROM session_seats
      WHERE session_id = ? AND user_id = ?
      LIMIT 1
    `, [sessionId, userId]);
    return rows.length > 0 ? rows[0] : null;
  } catch (err) {
    console.error('DB Error - getUserSeatM:', err);
    throw err;
  }
};

export const getUserSDetBySessionIdM = async (sessionId) => {
  try {
    const [rows] = await DB.query(`
    SELECT u.name, u.phone
    FROM users u
    JOIN session_seats ss ON ss.user_id = u.id
    WHERE ss.session_id = ?
    `, [sessionId]);
    return rows.length > 0 ? rows : null;
  } catch (err) {
    console.error('DB Error - getUserSDetBySessionIdM:', err);
    throw err;
  }
};


export const bookSeatM = async (sessionId, userId, seatNumber) => {
  try {
    console.log("sessionId:", sessionId, "seatNumber:", seatNumber, "userId:", userId);
    const [result] = await DB.query(`
      UPDATE session_seats
      SET user_id = ?, status = 'occupied'
      WHERE session_id = ? AND status = 'available' AND seat_number=?
      ORDER BY seat_number
      LIMIT 1
    `, [userId, sessionId, seatNumber]);

    return result.affectedRows > 0;
  } catch (err) {
    console.error('DB Error - bookSeatM:', err);
    throw err;
  }
};

export const unBookSeatM = async (sessionId, userId) => {
  try {
    const [result] = await DB.query(`
      UPDATE session_seats
      SET user_id = NULL, status = 'available'
      WHERE session_id = ? AND user_id = ?
      LIMIT 1
    `, [sessionId, userId]);

    return result.affectedRows > 0;
  } catch (err) {
    console.error('DB Error - unBookSeatM:', err);
    throw err;
  }
};


export const switchSeatM = async (sessionId, userId, seatNumber) => {
  const conn = await DB.getConnection();
  try {
    await conn.beginTransaction();

    const [unbookResult] = await conn.query(`
      UPDATE session_seats
      SET user_id = NULL, status = 'available'
      WHERE session_id = ? AND user_id = ?
      LIMIT 1
    `, [sessionId, userId]);

    const [bookResult] = await conn.query(`
      UPDATE session_seats
      SET user_id = ?, status = 'occupied'
      WHERE session_id = ? AND status = 'available' AND seat_number = ?
      LIMIT 1
    `, [userId, sessionId, seatNumber]);

    if (bookResult.affectedRows === 0) {
      await conn.rollback();
      return false;
    }

    await conn.commit();
    return true;

  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};
