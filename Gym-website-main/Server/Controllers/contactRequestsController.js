import { getAllContactRequestM, createContactRequestM, deleteContactRequestM } from '../Modules/contactRequestModule.js';

export async function getAllContactRequests(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const contactRequest = await getAllContactRequestM(page, limit);

    res.status(200).json(contactRequest);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false, message: `An error occurred while fetching contact requests.${error}`
    });
  }
}

export async function createContactRequest(req, res) {
  try {
    const newContactRequest = req.body;

    const result = await createContactRequestM(newContactRequest);

    if (result.insertId) {
      return res.status(201).json({
        success: true,
        message: 'Contact request was successfully created.'
      });
    }

    if (result.affectedRows === 2) {
      return res.status(200).json({
        success: true,
        message: 'Existing contact request was updated successfully.'
      });
    }

    return res.status(204).json({
      success: false,
      message: 'No changes were made to the contact request.'
    });
  } catch (error) {
    console.error('Contact request error:', error);
    res.status(500).json({
      success: false,
      message: `An error occurred while processing the contact request.${error}`
    });
  }
}

export async function deleteContactRequest(req, res) {
  try {
    await deleteContactRequestM(req.params.id);
    res.status(200).json({ message: 'Contact request deleted successfully' });
  }
  catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: `An error occurred while deleting the contact request.${error}` });
  }
}

