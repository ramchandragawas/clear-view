# 🚀 Quick Start Guide - ClearView Optical Website

## ✅ Your Fullstack Website is Ready!

**Frontend**: http://localhost:3000  
**Backend API**: http://localhost:5000 (needs setup)

This project includes:
- ✅ React frontend with dark/light mode
- ✅ Node.js/Express backend with PostgreSQL
- ✅ Email notifications (appointments & newsletter)
- ✅ Customer data management

---

## 🎯 Quick Setup (Choose Your Path)

### Option A: Frontend Only (No Backend - 2 minutes)
Just want to see the website without database/emails?

```bash
npm start
```

Website runs at http://localhost:3000  
**Note**: Contact form and newsletter will show errors without backend.

### Option B: Full Setup with Backend (10 minutes)

Get the complete system running with database and email notifications.

#### Step 1: Set Up Database (3 min)

**Get Free PostgreSQL Database:**
1. Go to [Neon.tech](https://neon.tech) (free, no credit card)
2. Sign up with GitHub
3. Create new project
4. Copy the connection string

#### Step 2: Configure Backend (2 min)

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add:

```env
DATABASE_URL="postgresql://..." # Paste from Neon
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASSWORD=your-app-password # See below
BUSINESS_EMAIL=your-business@email.com
```

**Get Gmail App Password** (for email notifications):
1. Google Account → Security → 2-Step Verification (enable it)
2. Search "App passwords" → Create new
3. Select Mail → Other → Name it "ClearView"
4. Copy 16-character password → Paste in `EMAIL_PASSWORD`

#### Step 3: Start Backend (3 min)

```bash
# Install backend dependencies
npm install

# Set up database
npm run prisma:generate
npm run prisma:migrate

# Start backend server
npm run dev
```

Backend runs at http://localhost:5000  
✅ Test: Open http://localhost:5000/health

#### Step 4: Start Frontend (2 min)

```bash
# In new terminal, go back to root folder
cd ..

# Start frontend
npm start
```

Frontend runs at http://localhost:3000

### 🎉 Test the Full System

1. **Newsletter**: Wait 5 seconds → popup appears → enter email → check inbox
2. **Appointment**: Go to Contact → fill form → submit → check inbox
3. **Database**: Run `cd backend && npm run prisma:studio` to see data

---

## 📝 Immediate Action Items

### 1️⃣ Update Contact Information (5 minutes)

Open these files and update YOUR details:

**Phone & WhatsApp:**
- [src/components/Header.js](src/components/Header.js#L17-L18)
- [src/components/Footer.js](src/components/Footer.js#L55)
- [src/pages/Contact.js](src/pages/Contact.js#L40)

**Business Address:**
- [src/components/Footer.js](src/components/Footer.js#L53)
- [src/pages/Contact.js](src/pages/Contact.js#L39)

**Email:**
- [src/components/Footer.js](src/components/Footer.js#L57)
- [src/pages/Contact.js](src/pages/Contact.js#L63)

**Hours:**
- [src/components/Header.js](src/components/Header.js#L22)
- [src/pages/Contact.js](src/pages/Contact.js#L170)

### 2️⃣ Test the Website (10 minutes)

- ✅ Click all navigation links
- ✅ Test on your phone (scan QR code or use Network URL)
- ✅ Fill out the contact form
- ✅ Click call/WhatsApp buttons
- ✅ Resize browser window to test responsiveness

### 3️⃣ Customize Content (30 minutes)

**Update Services & Pricing:**
- Edit [src/pages/Services.js](src/pages/Services.js)

**Update Brands You Carry:**
- Edit [src/pages/Products.js](src/pages/Products.js#L6) (brands array)

**Update About Page:**
- Edit [src/pages/About.js](src/pages/About.js) (story, team)

**Update Testimonials:**
- Edit [src/pages/Home.js](src/pages/Home.js#L109)

---

## 🖼️ Add Your Images (Optional)

1. Create folder: `public/images/`
2. Add your photos:
   - `hero-bg.jpg` - Shop interior
   - `team-1.jpg`, `team-2.jpg` - Team photos
   - `service-1.jpg` - Eye exam photo
   - `products.jpg` - Frame display

3. Update image references in the page files

---

## 🌐 Deploy Your Website

### Easiest: Netlify (Free, 5 minutes)

1. **Create GitHub account** (if you don't have one)
2. **Push your code:**
   ```bash
   git init
   git add .
   git commit -m "ClearView website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

3. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect GitHub
   - Select your repo
   - Build command: `npm run build`
   - Publish directory: `build`
   - Click "Deploy"

**Done! Your site will be live at**: `your-site-name.netlify.app`

---

## 📧 Setup Contact Form (EmailJS - Free)

1. **Install EmailJS:**
   ```bash
   npm install @emailjs/browser
   ```

2. **Create free account:** [emailjs.com](https://emailjs.com)

3. **Update Contact.js:**
   ```javascript
   import emailjs from '@emailjs/browser';
   
   const handleSubmit = (e) => {
     e.preventDefault();
     
     emailjs.send(
       'YOUR_SERVICE_ID',
       'YOUR_TEMPLATE_ID',
       formData,
       'YOUR_PUBLIC_KEY'
     ).then(() => {
       setFormStatus('Thank you! We will contact you shortly.');
     });
   };
   ```

---

## 🗺️ Add Google Maps

1. **Get embed code:** [Google Maps](https://maps.google.com)
2. **Search your address** → Click "Share" → "Embed a map"
3. **Copy iframe code**
4. **Replace map placeholder** in `src/pages/Contact.js` (line 195)

---

## 📊 Add Google Analytics (Optional)

1. **Create GA4 account:** [analytics.google.com](https://analytics.google.com)
2. **Get tracking ID** (G-XXXXXXXXXX)
3. **Add to** `public/index.html`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

---

## 🎯 Color Customization

Want different colors? Update these in CSS files:

**Primary Blue** (`#4a90e2`) - Buttons, links, icons
**Dark Navy** (`#1a1a2e`) - Text, headers
**Purple Gradient** (`#667eea` → `#764ba2`) - Hero, CTAs

Find & replace across all `.css` files with your brand colors.

---

## 📱 Social Media Setup

Update social links in `src/components/Footer.js` (line 18-26):
- Facebook: Your page URL
- Instagram: Your profile URL  
- Twitter/X: Your profile URL

---

## ✅ Pre-Launch Checklist

Before going live:

- [ ] All contact info updated (phone, email, address)
- [ ] Business hours accurate
- [ ] Services & pricing current
- [ ] Products/brands list accurate
- [ ] Team information updated
- [ ] Testimonials are real (or removed)
- [ ] All links tested
- [ ] Contact form works
- [ ] Mobile responsive tested
- [ ] Images optimized (< 200KB each)
- [ ] Google Business Profile created
- [ ] Domain name purchased (optional)

---

## 🆘 Troubleshooting

**Site not loading?**
- Check terminal for errors
- Try: `npm install` then `npm start`

**Changes not showing?**
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache

**Build fails?**
- Check for syntax errors
- Run: `npm install`

**Need help?**
- React docs: [react.dev](https://react.dev)
- React Router: [reactrouter.com](https://reactrouter.com)

---

## 📞 Support

**Development Server**: Already running at http://localhost:3000  
**Project Location**: `C:\Users\Lenovo\OneDrive\Desktop\clearview\clearview`

**Commands:**
```bash
npm start       # Start dev server
npm run build   # Create production build
npm test        # Run tests
```

---

## 🎉 Congratulations!

Your professional optical shop website is complete with:
- 5 fully functional pages
- Mobile responsive design
- Contact form & lead capture
- SEO optimization
- Professional branding

**Next**: Customize content → Add images → Deploy → Go live! 🚀

---

**Questions?** Check [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) for detailed information.
