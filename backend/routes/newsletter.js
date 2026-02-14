const express = require('express');
const router = express.Router();
const { validateNewsletter } = require('../middleware/validators');
const {
  subscribeNewsletter,
  getAllSubscribers,
  unsubscribeNewsletter,
  getNewsletterStats
} = require('../controllers/newsletterController');

/**
 * @swagger
 * /api/newsletter/subscribe:
 *   post:
 *     tags:
 *       - Newsletter
 *     summary: Subscribe to newsletter
 *     description: Subscribe to newsletter and receive a discount code
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Newsletter'
 *     responses:
 *       201:
 *         description: Successfully subscribed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/NewsletterResponse'
 *       400:
 *         description: Already subscribed or validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/subscribe', validateNewsletter, subscribeNewsletter);

/**
 * @swagger
 * /api/newsletter/unsubscribe:
 *   post:
 *     tags:
 *       - Newsletter
 *     summary: Unsubscribe from newsletter
 *     description: Unsubscribe an email from the newsletter
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Newsletter'
 *     responses:
 *       200:
 *         description: Successfully unsubscribed
 *       404:
 *         description: Email not found
 */
router.post('/unsubscribe', validateNewsletter, unsubscribeNewsletter);

/**
 * @swagger
 * /api/newsletter/subscribers:
 *   get:
 *     tags:
 *       - Newsletter
 *     summary: Get all subscribers
 *     description: Retrieve all newsletter subscribers (Admin only)
 *     parameters:
 *       - in: query
 *         name: active
 *         schema:
 *           type: boolean
 *         description: Filter by active subscribers
 *     responses:
 *       200:
 *         description: List of subscribers
 */
router.get('/subscribers', getAllSubscribers);

/**
 * @swagger
 * /api/newsletter/stats:
 *   get:
 *     tags:
 *       - Newsletter
 *     summary: Get newsletter statistics
 *     description: Get statistics about newsletter subscribers (Admin only)
 *     responses:
 *       200:
 *         description: Newsletter statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     active:
 *                       type: integer
 *                     unsubscribed:
 *                       type: integer
 *                     discountsClaimed:
 *                       type: integer
 *                     claimRate:
 *                       type: string
 */
router.get('/stats', getNewsletterStats);

module.exports = router;
