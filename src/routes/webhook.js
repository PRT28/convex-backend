import express from 'express';
import {verifyWhatsappToken, whatsappWebhook, chatSample}from '../controllers/webhook.js';

const router = express.Router();

router.get('/whatsapp', verifyWhatsappToken);
router.post('/whatsapp', whatsappWebhook);
router.post('/sample', chatSample)

export default router


