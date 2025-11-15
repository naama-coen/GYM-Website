import express from 'express';
import { createSeat} from '../Controllers/seatsController.js';
import { validateCreateSeat } from '../Validation/seatsValidation.js';
import { handleValidation } from '../Middleware/handleValidation.js'
const router = express.Router();

router.post('/',validateCreateSeat,handleValidation, createSeat);

export default router;
