const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'ClearView Optical API',
      version: '1.0.0',
      description: 'Professional optical shop backend API with appointment booking and newsletter management',
      contact: {
        name: 'ClearView Optical',
        email: 'info@clearview.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server'
      }
    ],
    tags: [
      {
        name: 'Appointments',
        description: 'Appointment booking and management'
      },
      {
        name: 'Newsletter',
        description: 'Newsletter subscription management'
      },
      {
        name: 'Health',
        description: 'Health check endpoints'
      }
    ],
    components: {
      schemas: {
        Appointment: {
          type: 'object',
          required: ['name', 'email', 'phone', 'service', 'date'],
          properties: {
            name: {
              type: 'string',
              example: 'John Doe',
              description: 'Customer full name'
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'john@example.com',
              description: 'Customer email address'
            },
            phone: {
              type: 'string',
              example: '+1234567890',
              description: 'Customer phone number'
            },
            service: {
              type: 'string',
              enum: ['eye-exam', 'contact-lens', 'frame-selection', 'lens-replacement', 'repair', 'other'],
              example: 'eye-exam',
              description: 'Type of service requested'
            },
            date: {
              type: 'string',
              format: 'date',
              example: '2026-02-20',
              description: 'Preferred appointment date'
            },
            message: {
              type: 'string',
              example: 'I need a comprehensive eye exam',
              description: 'Additional notes or requirements'
            }
          }
        },
        AppointmentResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            message: {
              type: 'string',
              example: 'Appointment request submitted successfully!'
            },
            data: {
              type: 'object',
              properties: {
                appointmentId: {
                  type: 'string',
                  format: 'uuid'
                },
                customerId: {
                  type: 'string',
                  format: 'uuid'
                },
                service: {
                  type: 'string'
                },
                preferredDate: {
                  type: 'string',
                  format: 'date-time'
                },
                status: {
                  type: 'string',
                  example: 'pending'
                }
              }
            }
          }
        },
        Newsletter: {
          type: 'object',
          required: ['email'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'customer@example.com',
              description: 'Subscriber email address'
            }
          }
        },
        NewsletterResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            message: {
              type: 'string',
              example: 'Successfully subscribed! Check your email for your discount code.'
            },
            data: {
              type: 'object',
              properties: {
                subscriberId: {
                  type: 'string',
                  format: 'uuid'
                },
                discountCode: {
                  type: 'string',
                  example: 'CLEARVIEW15-ABC123'
                }
              }
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string',
              example: 'Validation failed'
            },
            errors: {
              type: 'array',
              items: {
                type: 'object'
              }
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js', './server.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
