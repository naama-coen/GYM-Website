import { createSeatM } from '../Modules/seatsModule.js';

export const createSeat = async (req, res) => {
  try {
    const { seat_number, room_id } = req.body;
    const result = await createSeatM(seat_number, room_id);
    res.status(201).json({ id: result.insertId, seat_number, room_id });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while creating the seat.${err}`
    });
  }
};


