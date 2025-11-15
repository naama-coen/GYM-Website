import { getAllRoomsM, getRoomByIdM, createRoomM, updateRoomM, deleteRoomM } from '../Modules/roomsModule.js';

export const getAllRooms = async (req, res) => {
  try {
    const rooms = await getAllRoomsM();
    res.status(200).json(rooms);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while fetching rooms.${err}`
    });
  }
};

export const getRoomById = async (req, res) => {
  try {
    const room = await getRoomByIdM(req.params.id);
    if (!room) return res.status(404).json({ error: 'The requested room was not found.' });
    res.status(200).json(room);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while fetching the room.${err}`
    });
  }
};

export const createRoom = async (req, res) => {
  try {
    const { name } = req.body;
    const result = await createRoomM(name);
    res.status(201).json({ id: result.insertId, name });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while creating the room.${err}`
    });
  }
};

export const updateRoom = async (req, res) => {
  try {
    const { name } = req.body;
    await updateRoomM(req.params.id, name);
    res.status(200).json({ message: 'Room updated successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while updating the room.${err}`
    });
  }
};

export const deleteRoom = async (req, res) => {
  try {
    await deleteRoomM(req.params.id);
    res.status(200).json({ message: 'Room deleted successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while deleting the room.${err}`
    });
  }
};
