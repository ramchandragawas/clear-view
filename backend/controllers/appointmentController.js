const { PrismaClient } = require('@prisma/client');
const { sendAppointmentConfirmation, sendAppointmentNotification } = require('../services/emailService');

const prisma = new PrismaClient();

/**
 * Create new appointment
 * POST /api/appointments
 */
const createAppointment = async (req, res, next) => {
  try {
    const { name, email, phone, service, date, message } = req.body;

    // Check if customer exists
    let customer = await prisma.customer.findUnique({
      where: { email }
    });

    // Create or update customer
    if (customer) {
      // Update existing customer
      customer = await prisma.customer.update({
        where: { email },
        data: {
          name,
          phone,
          source: customer.source === 'newsletter' ? 'both' : 'appointment',
          updatedAt: new Date()
        }
      });
    } else {
      // Create new customer
      customer = await prisma.customer.create({
        data: {
          name,
          email,
          phone,
          source: 'appointment'
        }
      });
    }

    // Create appointment
    const appointment = await prisma.appointment.create({
      data: {
        customerId: customer.id,
        service,
        preferredDate: new Date(date),
        message: message || null,
        status: 'pending'
      }
    });

    // Send confirmation email to customer (async - don't wait)
    sendAppointmentConfirmation(appointment, customer).catch(err => {
      console.error('Failed to send customer confirmation email:', err);
    });

    // Send notification email to business (async - don't wait)
    sendAppointmentNotification(appointment, customer).catch(err => {
      console.error('Failed to send business notification email:', err);
    });

    res.status(201).json({
      success: true,
      message: 'Appointment request submitted successfully! We\'ll contact you shortly to confirm.',
      data: {
        appointmentId: appointment.id,
        customerId: customer.id,
        service,
        preferredDate: appointment.preferredDate,
        status: appointment.status
      }
    });

  } catch (error) {
    next(error);
  }
};

/**
 * Get all appointments (for admin)
 * GET /api/appointments
 */
const getAllAppointments = async (req, res, next) => {
  try {
    const { status, from, to } = req.query;

    const where = {};
    
    if (status) {
      where.status = status;
    }

    if (from || to) {
      where.preferredDate = {};
      if (from) where.preferredDate.gte = new Date(from);
      if (to) where.preferredDate.lte = new Date(to);
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: {
        customer: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true
          }
        }
      },
      orderBy: {
        preferredDate: 'asc'
      }
    });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments
    });

  } catch (error) {
    next(error);
  }
};

/**
 * Get single appointment
 * GET /api/appointments/:id
 */
const getAppointmentById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: {
        customer: true
      }
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.status(200).json({
      success: true,
      data: appointment
    });

  } catch (error) {
    next(error);
  }
};

/**
 * Update appointment status
 * PATCH /api/appointments/:id
 */
const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be one of: pending, confirmed, completed, cancelled'
      });
    }

    const updateData = { status };
    
    if (status === 'confirmed') {
      updateData.confirmedAt = new Date();
    } else if (status === 'completed') {
      updateData.completedAt = new Date();
    }

    const appointment = await prisma.appointment.update({
      where: { id },
      data: updateData,
      include: {
        customer: true
      }
    });

    res.status(200).json({
      success: true,
      message: `Appointment ${status} successfully`,
      data: appointment
    });

  } catch (error) {
    next(error);
  }
};

/**
 * Delete appointment
 * DELETE /api/appointments/:id
 */
const deleteAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;

    await prisma.appointment.delete({
      where: { id }
    });

    res.status(200).json({
      success: true,
      message: 'Appointment deleted successfully'
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  deleteAppointment
};
