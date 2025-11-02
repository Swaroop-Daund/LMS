# Learning Management System (LMS)

A full-stack Learning Management System built with React, Express, MongoDB, and Mongoose. Features include course management, material uploads, and file handling with Multer.

## Features

- **Course Management**: Create, read, update, and delete courses
- **Material Management**: Upload and manage course materials (files)
- **File Uploads**: Multer integration for handling file uploads
- **Responsive UI**: Bootstrap-based frontend with minimal Tailwind
- **CRUD Operations**: Full CRUD functionality for both courses and materials

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Multer (file uploads)
- CORS

### Frontend
- React
- React Router
- Axios
- Bootstrap 5
- HTML/CSS

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Installation

1. **Clone or navigate to the project directory**

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

   Or use the convenience script:
   ```bash
   npm run install-all
   ```

4. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/lms
   PORT=5000
   NODE_ENV=development
   ```

   For MongoDB Atlas, use:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lms
   ```

5. **Start MongoDB**

   Make sure MongoDB is running on your system:
   ```bash
   # On Windows (if installed as service, it should auto-start)
   # On macOS/Linux:
   sudo systemctl start mongod
   ```

## Running the Application

### Development Mode

1. **Start the backend server** (in the root directory)
   ```bash
   npm run dev
   ```
   Or:
   ```bash
   npm start
   ```

2. **Start the frontend** (in a new terminal, from root directory)
   ```bash
   npm run client
   ```

   The backend will run on `http://localhost:5000`
   The frontend will run on `http://localhost:3000`

### Production Mode

1. **Build the frontend**
   ```bash
   cd client
   npm run build
   cd ..
   ```

2. **Set NODE_ENV to production**
   ```bash
   # In .env file
   NODE_ENV=production
   ```

3. **Start the server**
   ```bash
   npm start
   ```

## Project Structure

```
LMS/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service files
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── models/                # Mongoose models
│   ├── Course.js
│   └── Material.js
├── routes/                # Express routes
│   ├── courses.js
│   └── materials.js
├── uploads/               # Uploaded files (created automatically)
│   ├── courses/          # Course images
│   └── materials/        # Course materials
├── server.js              # Express server entry point
├── package.json
└── README.md
```

## API Endpoints

### Courses

- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get a single course
- `POST /api/courses` - Create a new course (with image upload)
- `PUT /api/courses/:id` - Update a course (optional image update)
- `DELETE /api/courses/:id` - Delete a course

### Materials

- `GET /api/materials` - Get all materials
- `GET /api/materials/:id` - Get a single material
- `GET /api/materials/course/:courseId` - Get materials for a specific course
- `POST /api/materials` - Upload a new material (with file)
- `PUT /api/materials/:id` - Update a material (optional file update)
- `DELETE /api/materials/:id` - Delete a material

## File Upload Limits

- Course images: 5MB max (jpg, jpeg, png, gif)
- Course materials: 50MB max (any file type)

## Usage

1. **Create a Course**
   - Navigate to "Courses" → "Add New Course"
   - Fill in course details (title, description, instructor, etc.)
   - Optionally upload a course image
   - Click "Create Course"

2. **View Courses**
   - All courses are displayed on the main courses page
   - Click "View" to see course details and associated materials

3. **Upload Materials**
   - Navigate to "Materials" → "Add New Material"
   - Select a course, enter title and description
   - Upload a file (PDF, documents, videos, etc.)
   - Click "Upload Material"

4. **Manage Content**
   - Edit or delete courses and materials using the respective buttons
   - View and download materials from the course detail page

## Notes

- Upload directories (`uploads/courses` and `uploads/materials`) are created automatically
- Files are stored locally on the server
- In production, consider using cloud storage (AWS S3, Cloudinary, etc.) for file storage
- MongoDB connection string can be changed in the `.env` file

## Troubleshooting

- **MongoDB connection error**: Ensure MongoDB is running and the connection string is correct
- **Port already in use**: Change the PORT in `.env` or stop the process using port 5000
- **CORS errors**: Backend CORS is configured to allow all origins in development
- **File upload fails**: Check file size limits and ensure uploads directory has write permissions

## License

ISC

## Contributing

Feel free to submit issues and pull requests.
