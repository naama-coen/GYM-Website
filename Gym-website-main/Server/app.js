import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import classSessionsRoute from "../Server/Routes/classSessionsRoute.js"
import coursesRoute from "../Server/Routes/coursesRoute.js"
import membershipsRoute from "../Server/Routes/membershipsRoute.js"
import subscriptionsRoute from "../Server/Routes/subscriptionsRoute.js"
import usersRoute from "../Server/Routes/usersRoute.js"
import contactRequestRoute from '../Server/Routes/contactRequestsRoute.js'
import paymentsRoute from '../Server/Routes/paymentsRoute.js'
import Stripe from 'stripe';
import { generateRecurringSessions } from './Modules/recurringClassModule.js';
import recurringRoutes from './Routes/recurringClassesRoute.js';
import roomsRoute from './Routes/roomsRoute.js';
import sessionSeatsRoute from './Routes/sessionSeatsRoute.js'


const app = express();
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src *; script-src * 'unsafe-inline' 'unsafe-eval'; style-src * 'unsafe-inline'; img-src * data: blob:;"
  );
  next();
});


app.use(cors());

app.use(express.json());

dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.post('/create-payment-intent', async (req, res) => {
  const { amount } = req.body;

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'ils',
    });

    res.send({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});


app.use('/classSessions', classSessionsRoute)
app.use('/courses', coursesRoute)
app.use('/rooms', roomsRoute);
app.use('/memberships', membershipsRoute)
app.use('/subscriptions', subscriptionsRoute)
app.use('/contactRequests', contactRequestRoute)
app.use('/users', usersRoute)
app.use('/payments', paymentsRoute)
app.use('/recurring', recurringRoutes);
app.use('/sessionSeats', sessionSeatsRoute);

app.use('/uploads', express.static('uploads'));

generateRecurringSessions()
  .then(() => console.log('✔️ recurring sessions generated on server start'))
  .catch(err => console.error('⚠️ failed to generate recurring sessions:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

