import express from 'express';
import { createCheckoutSession, payListing } from '../controllers/payment.controller.js';

const router = express.Router();

// Create a checkout session
router.post('/create-checkout-session', createCheckoutSession);

// Mark a listing as paid
router.post('/pay/:id', payListing);

export default router;
