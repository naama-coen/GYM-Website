import express from 'express';
import {getAllPayments,createPayment} from '../Controllers/paymentsController.js';
import { isAdmin, verifyToken } from '../Middleware/authenticate.js';
import {validateCreatePayment} from '../Middleware/paymentsValidation.js';
import { handleValidation } from '../Middleware/handleValidation.js'

const router = express.Router();

router.get('',verifyToken,isAdmin, getAllPayments);
router.post('',validateCreatePayment, handleValidation,verifyToken, createPayment);

export default router;
