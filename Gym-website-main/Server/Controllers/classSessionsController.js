import { getAllClassSessionsM, getTrainerClassesThisMonthM, getClassSessionByIDM, createClassSessionM, updateClassSessionM, deleteClassSessionM } from '../Modules/classSessionsModule.js';

export async function getAllClassSessions(req, res) {
    try {
        const limit = req.query.limit ? parseInt(req.query.limit) : null;
        const page = parseInt(req.query.page) || 1;
         const trainerId = req.query.trainerId || null;

        const classSessions = await getAllClassSessionsM(limit, page,trainerId);
        res.status(200).json(classSessions);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: `An error occurred while fetching class sessions.${error}` });
    }
}

export async function getTrainerClassesThisMonth(req, res) {
    try {
        const trainerId = req.userId;
        console.log("trainerId", trainerId)
        const limit = req.query.limit ? parseInt(req.query.limit) : null;
        const page = req.query.page ? parseInt(req.query.page) : 1;

        const data = await getTrainerClassesThisMonthM(trainerId, limit, page);
        res.status(200).json(data);

    } catch (error) {
        console.error(error);
        if (error.message === 'INVALID_TRAINER_ID') {
            return res.status(400).json({
                success: false,
                message: 'The provided trainer ID is invalid or does not exist.',
            });
        }

        res.status(500).json({ success: false, message: `An error occurred while fetching the trainer\'s classes.${error}` });
    }
}

export async function getClassSessionByID(req, res) {
    try {
        const classSession = await getClassSessionByIDM(req.params.id);
        res.status(200).json(classSession);
    }
    catch (error) {
        console.error(error);
        if (error.message === 'ROOM_ALREADY_BOOKED') {
            return res.status(400).json({
                success: false,
                message: 'This room is already booked at the selected time. . Please choose a different time.',
                code: 'ROOM_CONFLICT'
            });
        }

        if (error.message === 'TRAINER_ALREADY_ASSIGNED') {
            return res.status(400).json({
                success: false,
                message: 'The trainer is already assigned to another session at the selected time.',
                code: 'TRAINER_CONFLICT'
            });
        }
        res.status(500).json({ success: false, message: `An error occurred while fetching the class session.${error}` });
    }
}

export async function createClassSession(req, res) {
    try {
        const newClassSessionObject = req.body;
        const classSession = await createClassSessionM(newClassSessionObject);
        res.status(200).json(classSession);
    }
    catch (error) {
        console.error(error);
        if (error.message === 'SESSION_ALREADY_EXISTS') {
            return res.status(400).json({
                success: false,
                message: 'A class is already scheduled in this room at the selected time. Please choose a different time.',
            });
        }
        if(error.message =='ROOM_ALREADY_BOOKED')
        {
            return res.status(400).json({
                success: false,
                message: 'A room is already scheduled in the selected time. Please choose a different room.',
            });
        }

        if(error.message =='TRAINER_ALREADY_ASSIGNED')
        {
            return res.status(400).json({
                success: false,
                message: 'This trainer is already scheduled in the selected time. Please choose a different trainer.',
            });
        }
        res.status(500).json({ success: false, message: `An error occurred while creating the class session.${error}` });
    }
}

export async function updateClassSession(req, res) {
    try {
        const id = req.params.id;
        const updateClassSessionObject = req.body;
        const classSession = await updateClassSessionM(id, updateClassSessionObject);
        res.status(200).json(classSession);
    }
    catch (error) {
        console.error(error);
        if (error.message === 'CLASS_SESSION_NOT_FOUND') {
            return res.status(404).json({
                success: false,
                message: 'The class session to update was not found.',
            });
        }

        res.status(500).json({ success: false, message: `An error occurred while updating the class session.${error}` });
    }
}

export async function deleteClassSession(req, res) {
    try {
        await deleteClassSessionM(req.params.id);
        res.status(200).json({ message: 'classSession deleted successfully' });
    }
    catch (error) {
        console.error(error);

        if (error.message === 'CLASS_SESSION_NOT_FOUND') {
            return res.status(404).json({
                success: false,
                message: 'The class session to delete was not found.',
            });
        }
        res.status(500).json({ success: false, message: `An error occurred while deleting the class session.${error}` });
    }
}

