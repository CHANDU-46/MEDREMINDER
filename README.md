# 💊 MEDREMINDER

A full-stack medication reminder web application that helps users manage their medication schedules with timely browser notifications.

## 🎯 Objective

Build a medication reminder web app with secure user authentication, CRUD operations for scheduling tablet alerts, and browser notifications at set times. Leverages React + Vite frontend, Express REST API backend, MongoDB for persistence, and JWT-based auth to demonstrate full-stack development skills.

## 🚀 Tech Stack

### Frontend
- **React 19.1.1** - UI library
- **Vite 7.1.7** - Build tool and dev server
- **React Router DOM 7.9.5** - Client-side routing
- **Axios 1.13.2** - HTTP client
- **CSS3** - Responsive styling with gradients

### Backend
- **Node.js** - Runtime environment
- **Express 5.x** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - ODM for MongoDB
- **JWT (jsonwebtoken)** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

## 📋 Features

✅ **User Authentication**
- Secure registration and login with JWT tokens
- Password hashing with bcrypt
- Protected routes with authentication middleware

✅ **Medication Management**
- Create reminders with tablet name, dosage, and time
- View all active and inactive reminders
- Toggle reminder status (active/inactive)
- Delete reminders
- Complete reminder history

✅ **Browser Notifications**
- Real-time notifications at scheduled times
- Automatic daily repetition
- Works when browser is open

✅ **User Profile**
- View account information
- Track reminder statistics

✅ **Responsive UI**
- Modern gradient design
- Card-based layouts
- Smooth animations and transitions
- Mobile-friendly interface

## 📁 Project Structure

```
MED_REMINDER/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── api/           # API configuration
│   │   ├── components/    # Reusable components (Header, ProtectedRoute)
│   │   ├── pages/         # Page components (Login, Dashboard, Reminders, Profile, History)
│   │   ├── App.jsx        # Main app component with routing
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── package.json
│   └── vite.config.js
│
└── Server/                # Backend Node.js application
    ├── src/
    │   ├── config/        # Database configuration
    │   ├── middleware/    # Auth middleware
    │   ├── models/        # Mongoose models (User, Reminder)
    │   ├── routes/        # API routes (auth, users, reminders)
    │   └── index.js       # Server entry point
    ├── .env               # Environment variables (DO NOT COMMIT)
    └── package.json
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/MED_REMINDER.git
cd MED_REMINDER
```

### 2. Backend Setup
```bash
cd Server
npm install
```

Create a `.env` file in the `Server` directory:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
```

Start the backend server:
```bash
npm run dev
```
Server will run on `http://localhost:5000`

### 3. Frontend Setup
```bash
cd ../client
npm install
```

Create a `.env` file in the `client` directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend dev server:
```bash
npm run dev
```
Frontend will run on `http://localhost:5173`

## 🔑 Environment Variables

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/medreminder` |
| `JWT_SECRET` | Secret key for JWT tokens | `your_secret_key_here` |
| `PORT` | Server port | `5000` |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/me` - Get current user profile (protected)

### Reminders
- `GET /api/reminders` - Get all user reminders (protected)
- `POST /api/reminders` - Create new reminder (protected)
- `PUT /api/reminders/:id` - Update reminder (protected)
- `DELETE /api/reminders/:id` - Delete reminder (protected)

## 🎨 Pages

1. **Login** (`/login`) - User authentication
2. **Register** (`/register`) - New user registration
3. **Dashboard** (`/dashboard`) - Home page with quick navigation
4. **Reminders** (`/reminders`) - Create and manage medication reminders
5. **Profile** (`/profile`) - View user account details
6. **History** (`/history`) - Complete reminder history and statistics

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt (10 salt rounds)
- Protected API routes with auth middleware
- CORS configuration for secure cross-origin requests
- Environment variables for sensitive data

## 🚀 Deployment

### Deploy Backend (Render/Railway/Heroku)
1. Push code to GitHub
2. Connect repository to deployment platform
3. Set environment variables
4. Deploy!

### Deploy Frontend (Vercel/Netlify)
1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable: `VITE_API_URL`

## 📝 Usage

1. **Register** a new account
2. **Login** with your credentials
3. Navigate to **Reminders** page
4. Click **"+ Add Reminder"**
5. Fill in tablet name, dosage, and time
6. **Allow notifications** when prompted
7. View all reminders in the **History** page
8. Get notified at scheduled times! 🔔

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Your Name - [GitHub Profile](https://github.com/YOUR_USERNAME)

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the database solution
- Express.js for the backend framework

---

**Note:** Remember to allow browser notifications for the app to work properly! 💊⏰
