import { bookSeatM, unBookSeatM, getAllSeatsBySessionIdM, getUserSeatM, getUserSDetBySessionIdM, switchSeatM } from '../Modules/sessionSeatsMoudule.js';

export const getAllSeatsBySessionId = async (req, res) => {
  try {
    const sessionId = req.query.sessionId;
    if (!sessionId) {
      return res.status(400).json({ error: 'Missing required parameter: sessionId.' });
    }

    const seats = await getAllSeatsBySessionIdM(sessionId);
    res.status(200).json(seats);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while fetching seats.${err}`
    });
  }
};


export const getUserSeat = async (req, res) => {
  try {
    const { sessionId } = req.query;
    const userId = req.userId;

    if (!sessionId || !userId) {
      return res.status(400).json({ success: false, error: 'Missing sessionId or userId.' });
    }

    const seat = await getUserSeatM(sessionId, userId);

    res.status(200).json(seat || null);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while retrieving user seat.${err}`
    });
  }
};

export const getUserSDetBySessionId = async (req, res) => {
  try {
    const { sessionId } = req.query;

    if (!sessionId) {
      return res.status(400).json({ success: false, error: 'Missing sessionId.' });
    }

    const seat = await getUserSDetBySessionIdM(sessionId);

    res.status(200).json(seat || null);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while retrieving user seat details.${err}`
    });
  }
};


export const bookSeat = async (req, res) => {
  try {
    const { sessionId, seatNumber } = req.body;
    const userId = req.userId;
    const success = await bookSeatM(sessionId, userId, seatNumber);
    if (!success) {
      return res.status(400).json({ success: false, status: 400, error: 'The selected seat is already taken or not available.' });
    }
    res.status(200).json({ message: 'Seat booked successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while booking the seat.${err}`
    });
  }
};


export const unBookSeat = async (req, res) => {
  try {
    const { sessionId } = req.body;
    const userId = req.userId;

    const success = await unBookSeatM(sessionId, userId);
    if (!success) {
      return res.status(400).json({ success: false, status: 400, error: 'No booked seat found for this user in the session.' });
    }

    res.status(200).json({ success: true, message: 'Seat unbooked successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while unbooking the seat.${err}`
    });
  }
};

export const switchSeat = async (req, res) => {
  try {
    const { sessionId, seatNumber } = req.body;
    const userId = req.userId;

    const success = await switchSeatM(sessionId, userId, seatNumber);

    if (!success) {
      return res.status(400).json({ success: false, error: 'Could not switch to the selected seat. It may already be taken.' });
    }

    res.status(200).json({ success: true, message: 'Seat switched successfully.' });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while switching the seat.${err}`
    });
  }
};

