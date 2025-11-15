import {
  getAllRecurringClassesM, getRecurringClassByIdM, createRecurringClassM, updateRecurringClassM, deleteRecurringClassM, generateRecurringSessions
} from '../Modules/recurringClassModule.js';

export async function createRecurringClasses(req, res) {
  try {
    await generateRecurringSessions();
    res.status(200).json({ message: 'Recurring classes generated successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while generating recurring classes. ${err}`
    });
  }
}

export async function getAllRecurringClasses(req, res) {
  try {
    const classes = await getAllRecurringClassesM();
    res.status(200).json(classes);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while fetching recurring classes.${err}`
    });
  }
}

export async function getRecurringClassById(req, res) {
  try {
    const cls = await getRecurringClassByIdM(req.params.id);
    if (!cls) return res.status(404).json({ error: 'The requested recurring class was not found.' });
    res.status(200).json(cls);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while fetching the recurring class.${err}`
    });
  }
}

export async function addRecurringClass(req, res) {
  try {
    const newClass = req.body;
    const result = await createRecurringClassM(newClass);
    res.status(201).json({ id: result.insertId });
  } catch (error) {
    console.error(error);
    if (error.message === 'ROOM_ALREADY_BOOKED') {
      return res.status(400).json({
        success: false,
        message: 'A class is already scheduled in this room on the selected day and time.',
        code: 'ROOM_CONFLICT'
      });
    }

    if (error.message === 'TRAINER_ALREADY_ASSIGNED') {
      return res.status(400).json({
        success: false,
        message: 'The selected trainer is already assigned to another class at this time.',
        code: 'TRAINER_CONFLICT'
      });
    }

    res.status(500).json({
      success: false,
      message: `An error occurred while creating the recurring class.${err}`
    });
  }
}

export async function updateRecurringClass(req, res) {
  try {
    const updatedClass = req.body;
    await updateRecurringClassM(req.params.id, updatedClass);
    res.status(200).json({ message: 'Recurring class updated successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while updating the recurring class.${err}`
    });
  }
}

export async function deleteRecurringClass(req, res) {
  try {
    await deleteRecurringClassM(req.params.id);
    res.status(200).json({ message: 'Recurring class deleted successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: `An error occurred while deleting the recurring class.${err}`
    });
  }
}
