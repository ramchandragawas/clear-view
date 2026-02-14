# Database Setup Guide

## Option 1: Free Cloud Database (Recommended for Testing)

### Using Neon (Free PostgreSQL)

1. **Sign up at Neon:**
   - Go to https://neon.tech
   - Sign up with GitHub or email
   - Click "Create Project"

2. **Get your connection string:**
   - After creating a project, you'll see a connection string like:
   ```
   postgresql://username:password@ep-xxxxx.region.aws.neon.tech/dbname?sslmode=require
   ```

3. **Update `.env` file:**
   - Replace the `DATABASE_URL` in your `.env` file with the Neon connection string

4. **Run migrations:**
   ```bash
   cd backend
   npx prisma migrate dev --name init
   npx prisma generate
   ```

### Using Supabase (Alternative)

1. Go to https://supabase.com
2. Create new project
3. Go to Settings → Database
4. Copy the connection string (URI mode)
5. Update `.env` with the connection string
6. Run migrations as shown above

## Option 2: Local PostgreSQL Installation

### Windows Installation:

1. **Download PostgreSQL:**
   - Go to https://www.postgresql.org/download/windows/
   - Download installer (latest version)

2. **Install PostgreSQL:**
   - Run installer
   - Remember the password you set for 'postgres' user
   - Default port: 5432

3. **Create database:**
   - Open pgAdmin or use command line:
   ```bash
   psql -U postgres
   CREATE DATABASE clearview;
   \q
   ```

4. **Update `.env`:**
   ```
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/clearview"
   ```

5. **Run migrations:**
   ```bash
   cd backend
   npx prisma migrate dev --name init
   npx prisma generate
   ```

## Email Configuration (Optional)

To enable email notifications:

1. **Gmail Setup:**
   - Enable 2FA on your Gmail account
   - Generate App Password: https://myaccount.google.com/apppasswords
   - Update `.env`:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-16-char-app-password
   ```

## Quick Test (Without Database)

To test the API endpoints without a database, use the in-memory mock mode (see server.js).
