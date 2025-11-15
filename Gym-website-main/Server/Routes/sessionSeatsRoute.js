import express from 'express';
import { getAllSeatsBySessionId, bookSeat, unBookSeat, switchSeat, getUserSeat, getUserSDetBySessionId } from '../Controllers/sessionSeatsController.js';
import { verifyToken } from '../Middleware/authenticate.js';
import { validateBookSeat, validateUnBookSeat, validateSwitchSeat } from '../Middleware/sessionSeatsValidation.js';
import { handleValidation } from '../Middleware/handleValidation.js'
const router = express.Router();

router.get('', getAllSeatsBySessionId);
router.get('/user', verifyToken, getUserSeat);
router.get('/usersDet', getUserSDetBySessionId);
router.put('/book', validateBookSeat,handleValidation, verifyToken, bookSeat);
router.put('/unBook', validateUnBookSeat,handleValidation, verifyToken, unBookSeat);
router.put('/switch', validateSwitchSeat,handleValidation, verifyToken, switchSeat);


export default router;
