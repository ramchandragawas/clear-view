# ClearView Optical - Backend API

Professional Node.js/Express backend for ClearView Optical shop with PostgreSQL database, email notifications, and comprehensive customer data management.

## 🚀 Features

- ✅ **Appointment Booking System** - Store customer appointments with email confirmations
- ✅ **Newsletter Subscription** - Email list management with automatic discount code generation
- ✅ **Email Notifications** - Automated emails using Nodemailer
- ✅ **Data Validation** - Comprehensive input validation with express-validator
- ✅ **Security** - Helmet.js, CORS, and rate limiting
- ✅ **Database** - PostgreSQL with Prisma ORM
- ✅ **Error Handling** - Centralized error handling middleware

## 📁 Project Structure

```
backend/
├── controllers/
│   ├── appointmentController.js    # Appointment business logic
│   └── newsletterController.js      # Newsletter business logic
├── middleware/
│   ├── errorHandler.js             # Error handling middleware
│   └── validators.js                # Request validation
├── prisma/
│   └── schema.prisma                # Database schema
├── routes/
│   ├── appointments.js              # Appointment routes
│   └── newsletter.js                # Newsletter routes
├── services/
│   └── emailService.js              # Email sending logic
├── .env.example                     # Environment variables template
├── .gitignore
├── package.json
├── server.js                        # Main server file
└── README.md
```

## 🛠️ Installation

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Set Up Database

You need a PostgreSQL database. Options:

**Option A: Local PostgreSQL**
```bash
# Install PostgreSQL locally
# Create database: clearview
```

**Option B: Cloud Database (Recommended)**
- [Neon](https://neon.tech) - Free PostgreSQL
- [Supabase](https://supabase.com) - Free PostgreSQL + extras
- [Railway](https://railway.app) - Free tier available

### 3. Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your values
```

**Required Environment Variables:**

```env
# Server
PORT=5000
NODE_ENV=development

# Database (get this from your database provider)
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"

# Email (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Business Settings
BUSINESS_EMAIL=info@clearview.com
BUSINESS_NAME="ClearView Optical"
FRONTEND_URL=http://localhost:3000

# Newsletter
NEWSLETTER_DISCOUNT_PERCENTAGE=15
NEWSLETTER_DISCOUNT_PREFIX=CLEARVIEW15
```

### 4. Set Up Gmail for Emails (Recommended for Development)

1. Go to your Google Account settings
2. Enable 2-Factor Authentication
3. Generate an App Password:
   - Account Settings → Security → 2-Step Verification → App passwords
   - Select "Mail" and "Other (Custom name)"
   - Copy the 16-character password
4. Use this password in `EMAIL_PASSWORD` in `.env`

### 5. Initialize Database

```bash
# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# (Optional) Open Prisma Studio to view your database
npm run prisma:studio
```

### 6. Start the Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## 📡 API Endpoints

### Health Check
```
GET /health
```

### Appointments

**Create Appointment**
```
POST /api/appointments
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "service": "eye-exam",
  "date": "2026-02-15",
  "message": "Optional message"
}
```

**Services:** `eye-exam`, `contact-lens`, `frame-selection`, `lens-replacement`, `repair`, `other`

**Get All Appointments** (Admin)
```
GET /api/appointments
GET /api/appointments?status=pending
GET /api/appointments?from=2026-02-01&to=2026-02-28
```

**Get Single Appointment** (Admin)
```
GET /api/appointments/:id
```

**Update Appointment Status** (Admin)
```
PATCH /api/appointments/:id
Content-Type: application/json

{
  "status": "confirmed"
}
```

**Statuses:** `pending`, `confirmed`, `completed`, `cancelled`

**Delete Appointment** (Admin)
```
DELETE /api/appointments/:id
```

### Newsletter

**Subscribe**
```
POST /api/newsletter/subscribe
Content-Type: application/json

{
  "email": "customer@example.com"
}
```

**Unsubscribe**
```
POST /api/newsletter/unsubscribe
Content-Type: application/json

{
  "email": "customer@example.com"
}
```

**Get All Subscribers** (Admin)
```
GET /api/newsletter/subscribers
GET /api/newsletter/subscribers?active=true
```

**Get Statistics** (Admin)
```
GET /api/newsletter/stats
```

## 📧 Email Templates

The backend sends beautiful HTML emails:

1. **Appointment Confirmation** - Sent to customer
2. **Appointment Notification** - Sent to business
3. **Newsletter Welcome** - Sent to subscriber with discount code

## 🗄️ Database Schema

### Customers
- Stores all customer information
- Linked to appointments
- Tracks newsletter subscription

### Appointments
- Stores appointment requests
- Linked to customers
- Tracks status changes

### Newsletter Subscribers
- Stores email subscribers
- Generates unique discount codes
- Tracks subscription status

## 🔒 Security Features

- **Helmet.js** - Sets security HTTP headers
- **CORS** - Cross-Origin Resource Sharing
- **Rate Limiting** - 100 requests per 15 minutes
- **Input Validation** - Express-validator
- **SQL Injection Protection** - Prisma ORM parameterized queries

## 🧪 Testing the API

### Using cURL

**Test Appointment:**
```bash
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Customer",
    "email": "test@example.com",
    "phone": "1234567890",
    "service": "eye-exam",
    "date": "2026-02-20",
    "message": "Test appointment"
  }'
```

**Test Newsletter:**
```bash
curl -X POST http://localhost:5000/api/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com"}'
```

### Using Postman or Thunder Client

Import the API endpoints and test directly in VS Code or Postman.

## 🚀 Deployment

### Option 1: Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Add environment variables in Vercel dashboard

### Option 2: Railway

1. Connect GitHub repo
2. Add environment variables
3. Deploy automatically

### Option 3: Render

1. Connect GitHub repo
2. Set build command: `npm install`
3. Set start command: `npm start`
4. Add environment variables

## 📊 Monitoring

Check logs for:
- Email sending status
- Database connection
- API requests
- Errors and warnings

## 🔧 Troubleshooting

**Database Connection Error**
- Check `DATABASE_URL` in `.env`
- Ensure PostgreSQL is running
- Run `npm run prisma:generate`

**Email Not Sending**
- Check email credentials in `.env`
- Verify Gmail App Password
- Check spam folder

**CORS Error**
- Update `FRONTEND_URL` in `.env`
- Ensure frontend URL matches exactly

**Port Already in Use**
- Change `PORT` in `.env`
- Kill process: `npx kill-port 5000`

## 📝 Notes

- Admin routes currently have no authentication (add JWT for production)
- Email sending is async - doesn't block API response
- Discount codes are unique and auto-generated
- All dates are stored in UTC

## 🔮 Future Enhancements

- [ ] JWT authentication for admin routes
- [ ] Admin dashboard UI
- [ ] SMS notifications (Twilio)
- [ ] Appointment reminders (cron jobs)
- [ ] Calendar integration
- [ ] Payment processing
- [ ] Customer portal

## 📄 License

ISC

---

**Need Help?** Check the main project README or contact support.
