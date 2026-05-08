# 🕉️ Mangalmurti Aarogya Va Baheddeshiya Seva Samiti

A full-stack MERN website for the NGO — featuring donation collection, program showcase, blood donation camp registration, and tricycle application portal.

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Payment | Razorpay |
| Auth | JWT + bcryptjs |
| Styling | Custom CSS (no framework) |

---

## 📁 Project Structure

```
mangalmurti/
├── server/                  # Express backend
│   ├── config/db.js         # MongoDB connection
│   ├── models/              # Mongoose models
│   │   ├── Donation.js
│   │   ├── BloodDonor.js
│   │   ├── TricycleRequest.js
│   │   ├── Contact.js
│   │   └── Admin.js
│   ├── routes/              # API route handlers
│   │   ├── donations.js     # Razorpay + donation CRUD
│   │   ├── blood.js         # Blood donor registration
│   │   ├── tricycle.js      # Tricycle applications
│   │   ├── contact.js       # Contact form
│   │   └── admin.js         # Auth + dashboard
│   ├── middleware/auth.js   # JWT middleware
│   ├── index.js             # Server entry point
│   └── .env.example
│
├── client/                  # React frontend
│   ├── public/index.html
│   └── src/
│       ├── context/AuthContext.js
│       ├── components/
│       │   ├── Navbar.js
│       │   └── Footer.js
│       ├── pages/
│       │   ├── Home.js
│       │   ├── About.js
│       │   ├── Programs.js
│       │   ├── Donate.js        # Razorpay integration
│       │   ├── BloodCamp.js
│       │   ├── Tricycle.js
│       │   ├── Gallery.js
│       │   ├── Contact.js
│       │   ├── AdminLogin.js
│       │   └── AdminDashboard.js
│       ├── App.js
│       ├── index.js
│       └── index.css
│
└── package.json             # Root scripts
```

---

## ⚡ Quick Start

### 1. Install Dependencies

```bash
npm run install-all
```

### 2. Setup Environment Variables

**server/.env** (copy from `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mangalmurti
JWT_SECRET=your_super_secret_key_here
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:3000
```

**client/.env** (copy from `.env.example`):
```env
REACT_APP_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
```

### 3. Create First Admin User

```bash
cd server
node -e "
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');
mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Admin.create({ name: 'Admin', email: 'admin@mangalmurti.org', password: 'Admin@123' });
  console.log('Admin created!');
  process.exit();
});
"
```

### 4. Run in Development

```bash
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Admin Panel: http://localhost:3000/admin

---

## 🌐 Pages & Routes

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, programs overview, impact stats, testimonials |
| About | `/about` | Organisation history, team, values, legal info |
| Programs | `/programs` | Detailed write-up of all 3 programs |
| Donate | `/donate` | Razorpay donation form with cause selection |
| Blood Camp | `/blood-camp` | Blood donor registration form |
| Tricycle | `/tricycle` | Tricycle application form |
| Gallery | `/gallery` | Photo gallery with category filters |
| Contact | `/contact` | Contact form + office info |
| Admin Login | `/admin` | Admin authentication |
| Admin Dashboard | `/admin/dashboard` | Manage donations, donors, applications, messages |

---

## 💳 Razorpay Setup

1. Create a Razorpay account at https://razorpay.com
2. Get your Key ID and Key Secret from the dashboard
3. Use **Test Mode** keys during development
4. Switch to **Live Mode** keys for production
5. Add keys to both `.env` files

---

## 🛡️ API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/donations/create-order` | Create Razorpay order |
| POST | `/api/donations/verify-payment` | Verify payment signature |
| GET | `/api/donations/stats` | Public donation stats |
| POST | `/api/contact` | Submit contact message |
| POST | `/api/blood/register` | Register blood donor |
| GET | `/api/blood/stats` | Blood donor stats |
| POST | `/api/tricycle/apply` | Apply for tricycle |
| GET | `/api/tricycle/stats` | Tricycle stats |

### Admin (requires JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/dashboard` | Dashboard stats |
| GET | `/api/donations` | All donations |
| GET | `/api/blood` | All blood donors |
| GET | `/api/tricycle` | All tricycle requests |
| PATCH | `/api/tricycle/:id/status` | Update application status |
| GET | `/api/contact` | All messages |
| PATCH | `/api/contact/:id/read` | Mark message as read |

---

## 🚀 Deployment

### Backend (e.g. Render / Railway)
1. Set all environment variables
2. Set start command: `node server/index.js`
3. Set `CLIENT_URL` to your production frontend URL

### Frontend (e.g. Vercel / Netlify)
1. Build: `cd client && npm run build`
2. Set `REACT_APP_RAZORPAY_KEY_ID` environment variable
3. Add a redirect rule: `/* → /index.html` (for React Router)
4. Update the `proxy` in `client/package.json` to your deployed backend URL

### MongoDB
Use [MongoDB Atlas](https://www.mongodb.com/atlas) for a free hosted MongoDB cluster.

---

## 🎨 Design

- **Colour palette**: Warm saffron (#E8681A), cream backgrounds, deep earthy tones
- **Fonts**: Playfair Display (headings) + DM Sans (body) + Tiro Devanagari Hindi (Sanskrit text)
- **Aesthetic**: Warm, trustworthy, cultural — rooted in Maharashtra's identity
- **80G Badge**: Shown on donation page to inform donors of tax benefits

---

## 📞 Support

For questions about setup, contact: **info@mangalmurti.org**

---

*Built with ❤️ for the community. सेवा परमो धर्मः।*
