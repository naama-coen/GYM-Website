import express from 'express';
import { getAllMemberships, getMembershipByID, createMembership, updateMembership, deleteMembership } from '../Controllers/membershipsController.js';
import { isAdmin, verifyToken } from '../Middleware/authenticate.js';
import { validateCreateMembership, validateUpdateMembership, validateDeleteMembership, validateGetMembershipById } from '../Middleware/membershipsValidation.js';
import { handleValidation } from '../Middleware/handleValidation.js'

const router = express.Router();

router.get('', getAllMemberships);
router.get('/:id', validateGetMembershipById, handleValidation, verifyToken, getMembershipByID);
router.post('', validateCreateMembership, handleValidation, verifyToken, isAdmin, createMembership);
router.put('/:id', validateUpdateMembership, handleValidation, verifyToken, isAdmin, updateMembership);
router.delete('/:id', validateDeleteMembership, handleValidation, verifyToken, isAdmin, deleteMembership);

export default router;
