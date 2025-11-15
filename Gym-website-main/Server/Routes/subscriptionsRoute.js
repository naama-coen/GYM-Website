import express from 'express';
import { getAllSubscriptions, getSubscriberByUserID, createSubscriber, updateSubscriber, deleteSubscriber } from '../Controllers/subscriptionsController.js';
import { verifyToken } from '../Middleware/authenticate.js';
import { validateCreateSubscription, validateUpdateSubscription, validateSubscriptionIdParam, validateUserIdParam } from '../Middleware/subscriptionsValidation.js';
import { handleValidation } from '../Middleware/handleValidation.js'

const router = express.Router();

router.get('/user', verifyToken, getSubscriberByUserID);
router.get('',verifyToken, getAllSubscriptions);
router.post('', validateCreateSubscription,handleValidation, verifyToken, createSubscriber);
router.put('/:id',validateUpdateSubscription,handleValidation, verifyToken, updateSubscriber);
router.delete('/:id',validateSubscriptionIdParam,handleValidation, verifyToken, deleteSubscriber);

export default router;
