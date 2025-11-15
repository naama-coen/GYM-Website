import DB from '../DB/DBConnection.js'

export async function getAllClassSessionsM(limit, page, trainerId = null) {
  try {
    let querySql = `
      SELECT 
        cs.id,
        cs.date_time,
        cs.max_participants,
        c.name AS course_name,
        r.name AS room_name,
        t.name AS trainer_name,
        COUNT(ss.id) AS total_seats,
        SUM(CASE WHEN ss.status = 'occupied' THEN 1 ELSE 0 END) AS occupied_seats,
        SUM(CASE WHEN ss.status = 'available' THEN 1 ELSE 0 END) AS available_seats
      FROM class_sessions cs
      JOIN courses c ON cs.class_id = c.id
      JOIN rooms r ON cs.room_id = r.id
      JOIN users t ON cs.trainer_id = t.id
      LEFT JOIN session_seats ss ON ss.session_id = cs.id
    `;

    const queryParams = [];
    let whereClauses = [];

    if (trainerId) {
      whereClauses.push(`cs.trainer_id = ?`);
      queryParams.push(trainerId);
    }

    if (whereClauses.length > 0) {
      querySql += ` WHERE ` + whereClauses.join(" AND ");
    }

    querySql += ` GROUP BY cs.id ORDER BY cs.date_time >= NOW() DESC, cs.date_time`;

    if (limit) {
      const offset = (page - 1) * limit;
      querySql += ` LIMIT ? OFFSET ?`;
      queryParams.push(limit, offset);
    }

    let countSql = 'SELECT COUNT(*) AS totalCount FROM class_sessions';
    const countParams = [];

    if (trainerId) {
      countSql += ' WHERE trainer_id = ?';
      countParams.push(trainerId);
    }

    const [classes_requests] = await DB.query(querySql, queryParams);
    const [countResult] = await DB.query(countSql, countParams);

    return {
      classes: classes_requests,
      totalCount: countResult[0].totalCount
    };
  } catch (err) {
    console.error("DB Error:", err);
    throw new Error('FAILED_FETCH_CLASS_SESSIONS');
  }
}

export async function getTrainerClassesThisMonthM(trainerId, limit, page) {
  try {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    const startDate = `${year}-${month.toString().padStart(2, '0')}-01 00:00:00`;

    let endYear = year;
    let endMonth = month + 1;
    if (endMonth > 12) {
      endMonth = 1;
      endYear += 1;
    }
    const endDate = `${endYear}-${endMonth.toString().padStart(2, '0')}-01 00:00:00`;

    let querySql = `
      SELECT 
        cs.id,
        cs.date_time,
        cs.max_participants,
        c.name AS course_name,
        r.name AS room_name,
        u.name AS trainer_name,
        COUNT(ss.id) AS total_seats,
        SUM(CASE WHEN ss.status = 'occupied' THEN 1 ELSE 0 END) AS occupied_seats,
        SUM(CASE WHEN ss.status = 'available' THEN 1 ELSE 0 END) AS available_seats
      FROM class_sessions cs
      JOIN courses c ON cs.class_id = c.id
      JOIN rooms r ON cs.room_id = r.id
      JOIN users u ON cs.trainer_id = u.id
      LEFT JOIN session_seats ss ON ss.session_id = cs.id
      WHERE cs.trainer_id = ?
        AND cs.date_time >= ?
        AND cs.date_time < ?
      GROUP BY cs.id
      ORDER BY cs.date_time DESC
      `;

    const queryParams = [trainerId, startDate, endDate];

    if (limit) {
      const offset = (page - 1) * limit;
      querySql += ` LIMIT ? OFFSET ?`;
      queryParams.push(limit, offset);
    }

    const countSql = `
      SELECT COUNT(*) AS totalCount
      FROM class_sessions cs
      WHERE cs.trainer_id = ?
        AND cs.date_time >= ?
        AND cs.date_time < ?
    `;

    const [classes] = await DB.query(querySql, queryParams);
    const [countResult] = await DB.query(countSql, [trainerId, startDate, endDate]);

    return {
      classes: classes,
      totalCount: countResult[0].totalCount
    };

  } catch (err) {
    console.error("DB Error:", err);
    throw new Error('FAILED_FETCH_TRAINER_CLASSES');
  }
}


export async function getClassSessionByIDM(id) {
  try {
    const querySql = `SELECT * FROM class_sessions WHERE id=?`
    const [class_session] = await DB.query(querySql, [id]);
    return class_session;
  } catch (err) {
    console.error("DB Error:", err);
    throw new Error('FAILED_FETCH_CLASS_SESSION_BY_ID');
  }
}

export async function createClassSessionM(newClassSession) {
  try {

    const [existingRoom] = await DB.query(
      `SELECT id FROM class_sessions WHERE room_id = ? AND date_time = ?`,
      [newClassSession.roomId, newClassSession.date_time]
    );

    if (existingRoom.length > 0) {
      throw new Error('ROOM_ALREADY_BOOKED');
    }

    const [existingTrainer] = await DB.query(
      `SELECT id FROM class_sessions WHERE trainer_id = ? AND date_time = ?`,
      [newClassSession.trainerId, newClassSession.date_time]
    );

    if (existingTrainer.length > 0) {
      throw new Error('TRAINER_ALREADY_ASSIGNED');
    }

    const querySql = `
        INSERT INTO class_sessions (class_id, trainer_id, room_id, date_time, max_participants)
        VALUES (?, ?, ?, ?, ?)`;

    const [result] = await DB.query(querySql, [
      newClassSession.classId,
      newClassSession.trainerId,
      newClassSession.roomId,
      newClassSession.date_time,
      newClassSession.max_participants
    ]);

    const sessionId = result.insertId;

    const [seats] = await DB.query(
      'SELECT seat_number FROM seats WHERE room_id = ?',
      [newClassSession.roomId]
    );

    for (const seat of seats) {
      await DB.query(
        'INSERT INTO session_seats (session_id, seat_number) VALUES (?, ?)',
        [sessionId, seat.seat_number]
      );
    }

    return { sessionId, insertedSeats: seats.length };

  } catch (err) {
    console.error("DB Error:", err);
    if (
      err.message === 'ROOM_ALREADY_BOOKED' ||
      err.message === 'TRAINER_ALREADY_ASSIGNED'
    ) {
      throw err;
    }

    if (err.code === 'ER_DUP_ENTRY') {
      throw new Error('SESSION_ALREADY_EXISTS');
    }

    throw new Error('FAILED_CREATE_CLASS_SESSION');
  }
}

export async function updateClassSessionM(id, updateClassSession) {
  try {
    const querySql = `UPDATE class_sessions SET class_id=?, trainer_id=?,location=?,date_time=?,max_participants=? WHERE id=?`
    const [class_session] = await DB.query(querySql, [updateClassSession.classId, updateClassSession.trainerId, updateClassSession.roomId, updateClassSession.date_time, updateClassSession.max_participants, id]);
    return class_session;
  } catch (err) {
    console.error("DB Error:", err);
    throw new Error('FAILED_UPDATE_CLASS_SESSION');
  }
}

export async function deleteClassSessionM(id) {
  try {
    const querySql = `DELETE FROM class_sessions WHERE id=?`
    const [result] = await DB.query(querySql, [id]);
    return result;
  } catch (err) {
    console.error("DB Error:", err);
    throw new Error('FAILED_DELETE_CLASS_SESSION');
  }
}






