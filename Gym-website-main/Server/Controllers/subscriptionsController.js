import { getAllSubscriptionsM, getSubscriberByUserIDM, createSubscriberM, updateSubscriberM, deleteSubscriberM } from '../Modules/subscriptionsModule.js';

export async function getAllSubscriptions(req, res) {
    try {
        const subscriptions = await getAllSubscriptionsM();
        res.status(200).json(subscriptions);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `Failed to fetch subscriptions: ${error}.`
        });
    }
}


export async function getSubscriberByUserID(req, res) {
    try {
        const userId = req.userId;
        const subscriber = await getSubscriberByUserIDM(userId);
        res.status(200).json(subscriber);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `Failed to fetch subscriber by user ID: ${error}`
        });
    }
}

export async function createSubscriber(req, res) {
    try {
        const newSubscriberObject = req.body;
        const userId = req.userId;
        const subscriber = await createSubscriberM(userId, newSubscriberObject);
        res.status(200).json(subscriber);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `Failed to create subscriber: ${error}.`
        });
    }
}

export async function updateSubscriber(req, res) {
    try {
        const id = req.userId;
        const updateSubscriberObject = req.body;
        const subscriber = await updateSubscriberM(id, updateSubscriberObject);
        res.status(200).json(subscriber);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `Failed to update subscriber: ${error}.`
        });
    }
}

export async function deleteSubscriber(req, res) {
    try {
        await deleteSubscriberM(req.userId);
        res.status(200).json({ message: 'subscriber deleted successfully.' });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `Failed to delete subscriber: ${error}.`
        });
    }
}
