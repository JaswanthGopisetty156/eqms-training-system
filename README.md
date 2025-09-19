# eQMS Training Management Application

A comprehensive Quality Management System (QMS) Training Application built with Next.js, React, Node.js, Express.js, and MongoDB. This application provides a complete solution for managing training programs, tracking requirements, and ensuring compliance within organizations.

## 🚀 Features

### Core Functionality
- **User Authentication & Authorization** - JWT-based authentication with role-based access control
- **Training Categories Management** - Organize training into logical categories
- **Training Types Management** - Define specific types of training within categories
- **Course Management** - Create and manage detailed training courses
- **Role Training Mapping** - Associate specific training requirements with user roles
- **Training Requirements Tracking** - Track individual training assignments and completion status

### User Roles
- **Admin** - Full access to all features including user management and system configuration
- **Trainer** - Can manage courses and view training data
- **User** - Can view assigned training and track progress

### Technical Features
- **Responsive Design** - Mobile-first design using Tailwind CSS
- **Real-time Updates** - Dynamic UI updates without page refreshes
- **Data Validation** - Comprehensive form validation on both frontend and backend
- **Search & Filtering** - Advanced search and filtering capabilities across all modules
- **Professional UI** - Clean, modern interface with consistent design patterns

## 🛠️ Technology Stack

### Frontend
- **Next.js 15.5.3** - React framework with App Router
- **React 19.1.0** - UI library
- **TypeScript** - Type safety and enhanced development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Headless UI** - Accessible UI components
- **Heroicons** - Beautiful SVG icons
- **React Hook Form** - Form management and validation
- **Axios** - HTTP client for API communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Joi** - Data validation
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger
- **CORS** - Cross-Origin Resource Sharing

## 🗂️ Project Structure

```
eQMS Training App/
├── client/                          # Frontend Next.js application
│   ├── src/
│   │   ├── app/                     # Next.js App Router pages
│   │   │   ├── dashboard/           # Protected dashboard pages
│   │   │   │   ├── categories/      # Training Categories CRUD
│   │   │   │   ├── training-types/  # Training Types CRUD
│   │   │   │   ├── courses/         # Courses CRUD
│   │   │   │   ├── role-training/   # Role Training Mappings CRUD
│   │   │   │   └── requirements/    # Training Requirements CRUD
│   │   │   ├── login/              # Authentication page
│   │   │   └── layout.tsx          # Root layout
│   │   ├── components/             # Reusable UI components
│   │   │   ├── ui/                 # Basic UI components
│   │   │   ├── Header.tsx          # Navigation header
│   │   │   └── Sidebar.tsx         # Navigation sidebar
│   │   ├── hooks/                  # Custom React hooks
│   │   │   └── useAuth.tsx         # Authentication hook
│   │   ├── lib/                    # Utility libraries
│   │   │   ├── api.ts              # API service configuration
│   │   │   └── utils.ts            # Helper functions
│   │   └── types/                  # TypeScript type definitions
│   ├── package.json
│   ├── tailwind.config.js
│   └── next.config.js
└── server/                         # Backend Node.js application
    ├── models/                     # Mongoose data models
    │   ├── User.js                 # User model with authentication
    │   ├── TrainingCategory.js     # Training category model
    │   ├── TrainingType.js         # Training type model
    │   ├── Course.js               # Course model
    │   ├── RoleTraining.js         # Role training mapping model
    │   └── TrainingRequirement.js  # Training requirement model
    ├── routes/                     # Express.js route handlers
    │   ├── auth.js                 # Authentication routes
    │   ├── trainingCategories.js   # Category CRUD routes
    │   ├── trainingTypes.js        # Training type CRUD routes
    │   ├── courses.js              # Course CRUD routes
    │   ├── roleTrainings.js        # Role training CRUD routes
    │   └── trainingRequirements.js # Requirement CRUD routes
    ├── middleware/                 # Express middleware
    │   └── auth.js                 # JWT authentication middleware
    ├── scripts/                    # Utility scripts
    │   └── seedData.js             # Database seeding script
    ├── package.json
    └── server.js                   # Main server file
```

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v8 or higher)
- **MongoDB** (v5 or higher) - either local installation or MongoDB Atlas

## ⚡ Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "eQMS Training App"
```

### 2. Setup Backend

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create environment variables (create .env file)
echo "MONGODB_URI=mongodb://localhost:27017/eqms-training" > .env
echo "JWT_SECRET=your-super-secret-jwt-key-here" >> .env
echo "NODE_ENV=development" >> .env
echo "PORT=5000" >> .env

# Seed the database with sample data
npm run seed

# Start the backend server
npm run dev
```

### 3. Setup Frontend

```bash
# Open a new terminal and navigate to client directory
cd client

# Install dependencies
npm install

# Create environment variables (create .env.local file)
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local

# Start the frontend development server
npm run dev
```

### 4. Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api

## 🔐 Default User Accounts

After running the seed script, you can log in with these default accounts:

| Role | Username | Password | Access Level |
|------|----------|----------|--------------|
| Admin | admin | admin123 | Full system access |
| Trainer | trainer | trainer123 | Course management |
| User | user | user123 | View training assignments |

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/eqms-training
JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=development
PORT=5000
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Database Configuration

The application uses MongoDB. You can use either:
- **Local MongoDB**: Install MongoDB locally and use `mongodb://localhost:27017/eqms-training`
- **MongoDB Atlas**: Create a free cluster and use the connection string

## 📊 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration (Admin only)
- `GET /api/auth/users` - Get all users (Admin only)

### Training Categories
- `GET /api/training-categories` - Get all categories
- `POST /api/training-categories` - Create category (Admin only)
- `PUT /api/training-categories/:id` - Update category (Admin only)
- `DELETE /api/training-categories/:id` - Delete category (Admin only)

### Training Types
- `GET /api/training-types` - Get all training types
- `POST /api/training-types` - Create training type (Admin only)
- `PUT /api/training-types/:id` - Update training type (Admin only)
- `DELETE /api/training-types/:id` - Delete training type (Admin only)

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create course (Admin/Trainer)
- `PUT /api/courses/:id` - Update course (Admin/Trainer)
- `DELETE /api/courses/:id` - Delete course (Admin/Trainer)

### Role Training Mappings
- `GET /api/role-trainings` - Get all role trainings
- `POST /api/role-trainings` - Create role training (Admin only)
- `PUT /api/role-trainings/:id` - Update role training (Admin only)
- `DELETE /api/role-trainings/:id` - Delete role training (Admin only)

### Training Requirements
- `GET /api/training-requirements` - Get all requirements
- `POST /api/training-requirements` - Create requirement (Admin only)
- `PUT /api/training-requirements/:id` - Update requirement (Admin only)
- `DELETE /api/training-requirements/:id` - Delete requirement (Admin only)

## 🎯 Usage Guide

### For Administrators
1. **User Management**: Create and manage user accounts
2. **Category Setup**: Define training categories to organize content
3. **Training Types**: Create specific training types within categories
4. **Course Creation**: Develop detailed training courses
5. **Role Mapping**: Associate training requirements with user roles
6. **Requirement Tracking**: Monitor training completion and compliance

### For Trainers
1. **Course Management**: Create and update training courses
2. **Content Development**: Add detailed course content and materials
3. **Progress Monitoring**: Track student progress and completion

### For Users
1. **Dashboard Overview**: View assigned training and progress
2. **Training Access**: Access assigned courses and materials
3. **Progress Tracking**: Monitor personal training completion status

## 🔍 Key Features in Detail

### Role-Based Access Control
- **Admin**: Full system access including user management and configuration
- **Trainer**: Course management and training oversight
- **User**: Access to assigned training and progress tracking

### Training Management Hierarchy
1. **Categories** → **Training Types** → **Courses**
2. **Role Mappings** define which training is required for specific roles
3. **Requirements** track individual assignments and completion

### Data Validation
- **Frontend**: Real-time form validation with user-friendly error messages
- **Backend**: Comprehensive data validation using Joi schemas
- **Database**: Mongoose schema validation with proper constraints

### Search and Filtering
- **Advanced Search**: Search across multiple fields in all modules
- **Smart Filtering**: Filter by categories, types, roles, and status
- **Real-time Results**: Instant search results without page reloads

## 🐛 Troubleshooting

### Common Issues

#### Backend Server Won't Start
- **Check MongoDB Connection**: Ensure MongoDB is running and accessible
- **Verify Environment Variables**: Ensure all required environment variables are set
- **Port Conflicts**: Check if port 5000 is already in use

#### Frontend Build Errors
- **Clear Node Modules**: Delete `node_modules` and run `npm install`
- **TypeScript Errors**: Run `npm run type-check` to identify type issues
- **Environment Variables**: Ensure `NEXT_PUBLIC_API_URL` is correctly set

#### Authentication Issues
- **JWT Secret**: Ensure `JWT_SECRET` is set in backend environment
- **Token Expiration**: Check if tokens have expired (24-hour default)
- **CORS Issues**: Verify CORS configuration in backend

#### Database Connection Issues
- **MongoDB Service**: Ensure MongoDB service is running
- **Connection String**: Verify the MongoDB URI format
- **Network Access**: Check firewall and network configurations

## 🚀 Deployment

### Backend Deployment (Node.js/Express)
1. Set production environment variables
2. Install production dependencies
3. Start with PM2 or similar process manager
4. Configure reverse proxy (nginx recommended)

### Frontend Deployment (Next.js)
1. Build the application: `npm run build`
2. Start production server: `npm start`
3. Or deploy to Vercel/Netlify for static hosting

### Database Deployment
- **MongoDB Atlas**: Recommended for production
- **Self-hosted**: Ensure proper security and backup procedures

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Review the troubleshooting section
- Check the API documentation for endpoint details

## 🏗️ Future Enhancements

- **Email Notifications**: Automated reminders for training deadlines
- **Certificate Management**: Digital certificates for completed training
- **Reporting Dashboard**: Advanced analytics and reporting features
- **Mobile Application**: Dedicated mobile app for training access
- **Integration APIs**: Connect with external LMS and HR systems
- **Advanced Workflows**: Approval processes and automated assignments

---

Built with ❤️ for quality management and training excellence.