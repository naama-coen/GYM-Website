import DB from '../DB/DBConnection.js';

export async function getAllRecurringClassesM() {
  try {
    const [rows] = await DB.query('SELECT * FROM recurring_classes');
    return rows;
  } catch (err) {
    console.error('DB Error - getAllRecurringClassesM:', err);
    throw new Error('FAILED_FETCH_RECURRING_CLASSES');
  }
}

export async function getRecurringClassByIdM(id) {
  try {
    const [rows] = await DB.query('SELECT * FROM recurring_classes WHERE id = ?', [id]);
    return rows[0];
  } catch (err) {
    console.error('DB Error - getRecurringClassByIdM:', err);
    throw err;
  }
}

export async function createRecurringClassM(newClass) {
  try {
    const [existingRoom] = await DB.query(
      `SELECT id FROM recurring_classes
       WHERE room_id = ? AND day_of_week = ? AND time = ?`,
      [newClass.roomId, newClass.day_of_week, newClass.time]
    );

    if (existingRoom.length > 0) {
      throw new Error('ROOM_ALREADY_BOOKED');
    }

    const [existingTrainer] = await DB.query(
      `SELECT id FROM recurring_classes
       WHERE trainer_id = ? AND day_of_week = ? AND time = ?`,
      [newClass.trainerId, newClass.day_of_week, newClass.time]
    );

    if (existingTrainer.length > 0) {
      throw new Error('TRAINER_ALREADY_ASSIGNED');
    }

    const query = `
      INSERT INTO recurring_classes (class_id, trainer_id, room_id, day_of_week, time, max_participants)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const [result] = await DB.query(query, [
      newClass.classId,
      newClass.trainerId,
      newClass.roomId,
      newClass.day_of_week,
      newClass.time,
      newClass.max_participants
    ]);

    return result;

  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      throw new Error('RECURRING_CLASS_ALREADY_EXISTS');
    }
    console.error('DB Error - createRecurringClassM:', err);
    throw err;
  }
}

export async function updateRecurringClassM(id, updatedClass) {
  try {
    const query = `UPDATE recurring_classes SET class_id = ?, trainer_id = ?, room_id = ?, day_of_week = ?, time = ?, max_participants = ?
                 WHERE id = ?`;
    const [result] = await DB.query(query, [
      updatedClass.classId,
      updatedClass.trainerId,
      updatedClass.roomId,
      updatedClass.day_of_week,
      updatedClass.time,
      updatedClass.max_participants,
      id
    ]);

    return result;
  } catch (err) {
    console.error('DB Error - updateRecurringClassM:', err);
    throw err;
  }
}

export async function deleteRecurringClassM(id) {
  try {
    const [result] = await DB.query('DELETE FROM recurring_classes WHERE id = ?', [id]);
    return result;
  } catch (err) {
    console.error('DB Error - deleteRecurringClassM:', err);
    throw err;
  }
}

const daysMap = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5
};

export async function generateRecurringSessions() {
  function formatDateToMySQL(d) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }
  

  try {
    const [templates] = await DB.query('SELECT * FROM recurring_classes');

    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start2 = new Date(start);
    start2.setDate(start2.getDate() - 28);
    const end = new Date(start);
    end.setDate(end.getDate() + 28);

    const [existingSessions] = await DB.query(
      `SELECT room_id, date_time FROM class_sessions 
       WHERE date_time BETWEEN ? AND ?`,
      [formatDateToMySQL(start2), formatDateToMySQL(end)]
    );

    const existingSet = new Set(
      existingSessions.map(s => `${s.room_id}-${formatDateToMySQL(new Date(s.date_time))}`)
    );

    for (const t of templates) {
      const weekday = daysMap[t.day_of_week];

      for (let d = new Date(start2); d <= end; d.setDate(d.getDate() + 1)) {
        if (d.getDay() !== weekday) continue;

        const [h, m, s] = t.time.split(':').map(Number);
        d.setHours(h, m, s || 0, 0);

        const dateStr = formatDateToMySQL(d);
        const roomDateKey = `${t.room_id}-${dateStr}`;

        if (existingSet.has(roomDateKey)) continue;

        try {
          const [result] = await DB.query(
            `INSERT INTO class_sessions (class_id, trainer_id, room_id, date_time, max_participants)
             VALUES (?, ?, ?, ?, ?)`,
            [t.class_id, t.trainer_id, t.room_id, dateStr, t.max_participants]
          );

          const sessionId = result.insertId;

          const [seats] = await DB.query(
            'SELECT seat_number FROM seats WHERE room_id = ?',
            [t.room_id]
          );

          if (seats.length > 0) {
            const values = seats.map(seat => [sessionId, seat.seat_number]);
            await DB.query(
              'INSERT INTO session_seats (session_id, seat_number) VALUES ?',
              [values]
            );
          }
        } catch (err) {
          // Optionally log or handle per-session errors
        }
      }
    }
  } catch (err) {
    console.error('DB Error - generateRecurringSessions:', err);
    throw new Error('FAILED_GENERATE_RECURRING_SESSIONS');
  }
}

