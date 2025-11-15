import DB from '../DB/DBConnection.js'

export const createSeatM = async (seat_number,room_id ) => {
  try {
    const [result] = await DB.query(
      'INSERT INTO seats (seat_number, room_id, status) VALUES (?, ?)',
      [seat_number, room_id]
    );
    return result;
  } catch (err) {
    console.error('DB Error - createSeatM:', err);
    throw err;
  }
};