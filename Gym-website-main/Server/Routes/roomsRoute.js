import express from 'express';
import { getAllRooms, getRoomById, createRoom, updateRoom, deleteRoom } from '../Controllers/roomsController.js';
import { verifyToken, isAdmin } from '../Middleware/authenticate.js';
import { validateCreateRoom, validateUpdateRoom, validateDeleteRoom } from '../Middleware/roomsValidation.js';
import { handleValidation } from '../Middleware/handleValidation.js'

const router = express.Router();

router.get('/', verifyToken, isAdmin, getAllRooms);
router.get('/:id', getRoomById);
router.post('/', validateCreateRoom, handleValidation, verifyToken, isAdmin, createRoom);
router.put('/:id', validateUpdateRoom, handleValidation, verifyToken, isAdmin, updateRoom);
router.delete('/:id', validateDeleteRoom, handleValidation, verifyToken, isAdmin, deleteRoom);

export default router;
