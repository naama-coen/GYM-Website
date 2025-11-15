import express from 'express';
import {getAllContactRequests,createContactRequest,deleteContactRequest} from '../Controllers/contactRequestsController.js';
import { verifyToken, isAdmin } from '../Middleware/authenticate.js';
import {validateCreateContactRequest} from '../Middleware/contactRequestsValidation.js'
import { handleValidation } from '../Middleware/handleValidation.js'

const router = express.Router();

router.get('',verifyToken,isAdmin, getAllContactRequests);
router.post('', validateCreateContactRequest,handleValidation, createContactRequest);
router.delete('/:id',verifyToken,isAdmin, deleteContactRequest);

export default router;
