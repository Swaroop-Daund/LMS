const express = require('express');
const router = express.Router();
const Material = require('../models/Material');
const Course = require('../models/Course');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads/materials');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for course materials
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'material-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
});

// GET all materials
router.get('/', async (req, res) => {
  try {
    const materials = await Material.find().populate('courseId', 'title').sort({ uploadedAt: -1 });
    res.json(materials);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET materials by course ID
router.get('/course/:courseId', async (req, res) => {
  try {
    const materials = await Material.find({ courseId: req.params.courseId }).sort({ uploadedAt: -1 });
    res.json(materials);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single material by ID
router.get('/:id', async (req, res) => {
  try {
    const material = await Material.findById(req.params.id).populate('courseId', 'title');
    if (!material) {
      return res.status(404).json({ error: 'Material not found' });
    }
    res.json(material);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE new material
router.post('/', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { title, description, courseId } = req.body;

    // Verify course exists
    const course = await Course.findById(courseId);
    if (!course) {
      // Delete uploaded file if course doesn't exist
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ error: 'Course not found' });
    }

    const material = new Material({
      title,
      description: description || '',
      courseId,
      fileUrl: `/uploads/materials/${req.file.filename}`,
      fileName: req.file.originalname,
      fileType: req.file.mimetype,
      fileSize: req.file.size
    });

    await material.save();
    res.status(201).json(material);
  } catch (error) {
    // Delete uploaded file on error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(400).json({ error: error.message });
  }
});

// UPDATE material
router.put('/:id', upload.single('file'), async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(404).json({ error: 'Material not found' });
    }

    // If new file is uploaded, delete old one
    if (req.file) {
      const oldFilePath = path.join(__dirname, '..', material.fileUrl);
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
      material.fileUrl = `/uploads/materials/${req.file.filename}`;
      material.fileName = req.file.originalname;
      material.fileType = req.file.mimetype;
      material.fileSize = req.file.size;
    }

    material.title = req.body.title || material.title;
    material.description = req.body.description !== undefined ? req.body.description : material.description;

    await material.save();
    res.json(material);
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(400).json({ error: error.message });
  }
});

// DELETE material
router.delete('/:id', async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) {
      return res.status(404).json({ error: 'Material not found' });
    }

    // Delete associated file
    const filePath = path.join(__dirname, '..', material.fileUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await Material.findByIdAndDelete(req.params.id);
    res.json({ message: 'Material deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
