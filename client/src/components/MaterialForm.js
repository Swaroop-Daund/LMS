import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { materialsAPI, coursesAPI } from '../services/api';

const MaterialForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const isEdit = !!id;
  const courseIdParam = searchParams.get('courseId');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    courseId: courseIdParam || '',
  });
  const [file, setFile] = useState(null);
  const [courses, setCourses] = useState([]);
  const [existingFile, setExistingFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCourses();
    if (isEdit) {
      fetchMaterial();
    }
  }, [id, isEdit]);

  const fetchCourses = async () => {
    try {
      const response = await coursesAPI.getAll();
      setCourses(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMaterial = async () => {
    try {
      const response = await materialsAPI.getById(id);
      const material = response.data;
      setFormData({
        title: material.title,
        description: material.description || '',
        courseId: material.courseId._id || material.courseId,
      });
      setExistingFile({
        name: material.fileName,
        url: material.fileUrl,
      });
    } catch (err) {
      setError('Failed to load material');
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
      setExistingFile(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('courseId', formData.courseId);
      if (file) {
        data.append('file', file);
      }

      if (isEdit) {
        await materialsAPI.update(id, data);
      } else {
        await materialsAPI.create(data);
      }
      navigate('/materials');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save material');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h3>{isEdit ? 'Edit Material' : 'Upload New Material'}</h3>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="courseId" className="form-label">
                    Course <span className="text-danger">*</span>
                  </label>
                  <select
                    className="form-select"
                    id="courseId"
                    name="courseId"
                    value={formData.courseId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a course</option>
                    {courses.map((course) => (
                      <option key={course._id} value={course._id}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="title" className="form-label">
                    Title <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label">
                    Description
                  </label>
                  <textarea
                    className="form-control"
                    id="description"
                    name="description"
                    rows="3"
                    value={formData.description}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label htmlFor="file" className="form-label">
                    File {!isEdit && <span className="text-danger">*</span>}
                  </label>
                  <input
                    type="file"
                    className="form-control"
                    id="file"
                    onChange={handleFileChange}
                    required={!isEdit}
                  />
                  {existingFile && !file && (
                    <div className="mt-2">
                      <small className="text-muted">
                        Current file: {existingFile.name}
                        <br />
                        <a
                          href={`http://localhost:5000${existingFile.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View/Download
                        </a>
                      </small>
                    </div>
                  )}
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/materials')}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading
                      ? 'Saving...'
                      : isEdit
                      ? 'Update Material'
                      : 'Upload Material'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialForm;
