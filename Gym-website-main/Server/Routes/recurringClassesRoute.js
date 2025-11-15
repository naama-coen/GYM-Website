import express from 'express';
import {
    createRecurringClasses, getAllRecurringClasses, getRecurringClassById, addRecurringClass, updateRecurringClass, deleteRecurringClass
} from '../Controllers/recurringClassController.js';
import { validateRecurringClass, validateRecurringClassIdParam } from '../Middleware/recurringClassValidation.js';
import { handleValidation } from '../Middleware/handleValidation.js'
import { isAdmin, verifyToken } from '../Middleware/authenticate.js';

const router = express.Router();

router.post('/generate', createRecurringClasses);
router.get('/', getAllRecurringClasses);
router.get('/:id', validateRecurringClassIdParam, handleValidation, getRecurringClassById);
router.post('/', validateRecurringClass, handleValidation, verifyToken, isAdmin, addRecurringClass);
router.put('/:id', validateRecurringClass, validateRecurringClassIdParam, handleValidation, verifyToken, isAdmin, updateRecurringClass);
router.delete('/:id', validateRecurringClassIdParam, handleValidation, verifyToken, isAdmin, deleteRecurringClass);

export default router;
