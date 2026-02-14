const { PrismaClient } = require('@prisma/client');
const { customAlphabet } = require('nanoid');
const { sendNewsletterWelcome } = require('../services/emailService');

const prisma = new PrismaClient();

// Generate unique discount code
const generateDiscountCode = () => {
  const nanoid = customAlphabet('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 6);
  const prefix = process.env.NEWSLETTER_DISCOUNT_PREFIX || 'CLEARVIEW15';
  return `${prefix}-${nanoid()}`;
};

/**
 * Subscribe to newsletter
 * POST /api/newsletter/subscribe
 */
const subscribeNewsletter = async (req, res, next) => {
  try {
    const { email } = req.body;

    // Check if already subscribed
    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email }
    });

    if (existing) {
      if (existing.unsubscribed) {
        // Resubscribe
        const discountCode = generateDiscountCode();
        
        const subscriber = await prisma.newsletterSubscriber.update({
          where: { email },
          data: {
            unsubscribed: false,
            unsubscribedAt: null,
            subscribedAt: new Date(),
            discountCode,
            discountClaimed: false
          }
        });

        // Update customer record if exists
        await prisma.customer.updateMany({
          where: { email },
          data: {
            newsletterSubscribed: true,
            newsletterSubscribedAt: new Date(),
            source: 'both'
          }
        });

        // Send welcome email
        sendNewsletterWelcome(email, discountCode).catch(err => {
          console.error('Failed to send newsletter welcome email:', err);
        });

        return res.status(200).json({
          success: true,
          message: 'Welcome back! Check your email for your new discount code.',
          data: {
            subscriberId: subscriber.id,
            discountCode: subscriber.discountCode
          }
        });
      }

      return res.status(400).json({
        success: false,
        message: 'This email is already subscribed to our newsletter'
      });
    }

    // Create new subscriber
    const discountCode = generateDiscountCode();
    
    const subscriber = await prisma.newsletterSubscriber.create({
      data: {
        email,
        discountCode,
        source: 'popup'
      }
    });

    // Check if customer exists and update
    const customer = await prisma.customer.findUnique({
      where: { email }
    });

    if (customer) {
      await prisma.customer.update({
        where: { email },
        data: {
          newsletterSubscribed: true,
          newsletterSubscribedAt: new Date(),
          source: customer.source === 'appointment' ? 'both' : 'newsletter'
        }
      });
    } else {
      // Create customer record
      await prisma.customer.create({
        data: {
          email,
          name: 'Newsletter Subscriber',
          phone: '',
          newsletterSubscribed: true,
          newsletterSubscribedAt: new Date(),
          source: 'newsletter'
        }
      });
    }

    // Send welcome email with discount code
    sendNewsletterWelcome(email, discountCode).catch(err => {
      console.error('Failed to send newsletter welcome email:', err);
    });

    res.status(201).json({
      success: true,
      message: 'Successfully subscribed! Check your email for your discount code.',
      data: {
        subscriberId: subscriber.id,
        discountCode: subscriber.discountCode
      }
    });

  } catch (error) {
    next(error);
  }
};

/**
 * Get all newsletter subscribers (for admin)
 * GET /api/newsletter/subscribers
 */
const getAllSubscribers = async (req, res, next) => {
  try {
    const { active } = req.query;

    const where = {};
    
    if (active === 'true') {
      where.unsubscribed = false;
    } else if (active === 'false') {
      where.unsubscribed = true;
    }

    const subscribers = await prisma.newsletterSubscriber.findMany({
      where,
      orderBy: {
        subscribedAt: 'desc'
      }
    });

    res.status(200).json({
      success: true,
      count: subscribers.length,
      data: subscribers
    });

  } catch (error) {
    next(error);
  }
};

/**
 * Unsubscribe from newsletter
 * POST /api/newsletter/unsubscribe
 */
const unsubscribeNewsletter = async (req, res, next) => {
  try {
    const { email } = req.body;

    const subscriber = await prisma.newsletterSubscriber.findUnique({
      where: { email }
    });

    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: 'Email not found in our subscriber list'
      });
    }

    if (subscriber.unsubscribed) {
      return res.status(400).json({
        success: false,
        message: 'This email is already unsubscribed'
      });
    }

    await prisma.newsletterSubscriber.update({
      where: { email },
      data: {
        unsubscribed: true,
        unsubscribedAt: new Date()
      }
    });

    // Update customer record
    await prisma.customer.updateMany({
      where: { email },
      data: {
        newsletterSubscribed: false
      }
    });

    res.status(200).json({
      success: true,
      message: 'Successfully unsubscribed from newsletter'
    });

  } catch (error) {
    next(error);
  }
};

/**
 * Get newsletter statistics (for admin)
 * GET /api/newsletter/stats
 */
const getNewsletterStats = async (req, res, next) => {
  try {
    const totalSubscribers = await prisma.newsletterSubscriber.count();
    const activeSubscribers = await prisma.newsletterSubscriber.count({
      where: { unsubscribed: false }
    });
    const unsubscribed = await prisma.newsletterSubscriber.count({
      where: { unsubscribed: true }
    });
    const discountsClaimed = await prisma.newsletterSubscriber.count({
      where: { discountClaimed: true }
    });

    res.status(200).json({
      success: true,
      data: {
        total: totalSubscribers,
        active: activeSubscribers,
        unsubscribed,
        discountsClaimed,
        claimRate: totalSubscribers > 0 
          ? ((discountsClaimed / totalSubscribers) * 100).toFixed(2) 
          : 0
      }
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  subscribeNewsletter,
  getAllSubscribers,
  unsubscribeNewsletter,
  getNewsletterStats
};
