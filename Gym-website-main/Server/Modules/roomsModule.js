import DB from '../DB/DBConnection.js'

export const getAllRoomsM = async () => {
  try {
    const [rows] = await DB.query('SELECT * FROM rooms');
    return rows;
  } catch (err) {
    console.error('DB Error - getAllRoomsM:', err);
    throw new Error('FAILED_FETCH_ROOMS');
  }
};

export const getRoomByIdM = async (id) => {
  try {
    const [rows] = await DB.query('SELECT * FROM rooms WHERE id = ?', [id]);
    return rows[0];
  } catch (err) {
    console.error('DB Error - getRoomByIdM:', err);
    throw err;
  }
};

export const createRoomM = async (name) => {
  try {
    const [result] = await DB.query('INSERT INTO rooms (name) VALUES (?)', [name]);
    return result;
  } catch (err) {
    console.error('DB Error - createRoomM:', err);
    throw err;
  }
};

export const updateRoomM = async (id, name) => {
  try {
    const [result] = await DB.query('UPDATE rooms SET name = ? WHERE id = ?', [name, id]);
    return result;
  } catch (err) {
    console.error('DB Error - updateRoomM:', err);
    throw err;
  }
};

export const deleteRoomM = async (id) => {
  try {
    const [result] = await DB.query('DELETE FROM rooms WHERE id = ?', [id]);
    return result;
  } catch (err) {
    console.error('DB Error - deleteRoomM:', err);
    throw err;
  }
};
