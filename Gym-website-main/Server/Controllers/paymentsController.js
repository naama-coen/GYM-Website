import { getAllPaymentsM,createPaymentM} from '../Modules/paymentsModule.js';

export async function getAllPayments(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const payments = await getAllPaymentsM(page, limit);
        res.status(200).json(payments);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while fetching payments.${error}`
        });
    }
}



export async function createPayment(req, res) {
    try {
        const userId = req.userId;
        const newPaymentObject = req.body;
        const payment = await createPaymentM(userId, newPaymentObject);
        res.status(200).json(payment);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while creating the payment.${error}`
        });
    }
}

export async function updatePayment(req, res) {
    try {
        const id=req.params.id;
        const updatePaymentObject=req.body;
        const payment = await updatePaymentM(id,updatePaymentObject);
        res.status(200).json(payment);
    } 
    catch (error) {
        console.error(error); 
res.status(500).json({
      success: false,
      message: 'An error occurred while updating the payment.'
    });    }
}

export async function deletePayment(req, res) {
    try {
        await deletePaymentM(req.params.id);
        res.status(200).json({ message: 'Payment was deleted successfully.' });
    } 
    catch (error) {
        console.error(error); 
res.status(500).json({
      success: false,
      message: 'An error occurred while deleting the payment.'
    });    }
}
