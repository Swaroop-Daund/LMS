import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { coursesAPI, materialsAPI } from '../services/api';

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCourse();
    fetchMaterials();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const response = await coursesAPI.getById(id);
      setCourse(response.data);
    } catch (err) {
      setError('Failed to load course');
      console.error(err);
    }
  };

  const fetchMaterials = async () => {
    try {
      const response = await materialsAPI.getByCourseId(id);
      setMaterials(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMaterialDelete = async (materialId) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      try {
        await materialsAPI.delete(materialId);
        fetchMaterials();
      } catch (err) {
        alert('Failed to delete material');
        console.error(err);
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="container">
        <div className="alert alert-danger" role="alert">
          {error || 'Course not found'}
        </div>
        <Link to="/courses" className="btn btn-primary">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-8">
          {course.image && (
            <img
              src={`http://localhost:5000${course.image}`}
              className="img-fluid rounded mb-4"
              alt={course.title}
              style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }}
            />
          )}
          <h1>{course.title}</h1>
          <p className="text-muted">by {course.instructor}</p>
          <div className="mb-3">
            <span className="badge bg-primary me-2">{course.category}</span>
            <span className="badge bg-info me-2">{course.duration} hours</span>
            <span className="badge bg-success">${course.price}</span>
          </div>
          <hr />
          <h4>Description</h4>
          <p>{course.description}</p>
        </div>
        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5>Course Materials</h5>
            </div>
            <div className="card-body">
              <Link
                to={`/materials/new?courseId=${id}`}
                className="btn btn-primary btn-sm w-100 mb-3"
              >
                Add Material
              </Link>
              {materials.length === 0 ? (
                <p className="text-muted">No materials added yet.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {materials.map((material) => (
                    <li key={material._id} className="list-group-item">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <strong>{material.title}</strong>
                          <br />
                          <small className="text-muted">{material.fileName}</small>
                        </div>
                        <div className="btn-group btn-group-sm">
                          <a
                            href={`http://localhost:5000${material.fileUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline-primary"
                          >
                            Download
                          </a>
                          <button
                            onClick={() => handleMaterialDelete(material._id)}
                            className="btn btn-outline-danger"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <Link to="/courses" className="btn btn-secondary me-2">
          Back to Courses
        </Link>
        <Link to={`/courses/edit/${id}`} className="btn btn-warning">
          Edit Course
        </Link>
      </div>
    </div>
  );
};

export default CourseDetail;
