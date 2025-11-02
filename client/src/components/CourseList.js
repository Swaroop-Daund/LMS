import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { coursesAPI } from '../services/api';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await coursesAPI.getAll();
      setCourses(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load courses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await coursesAPI.delete(id);
        fetchCourses();
      } catch (err) {
        alert('Failed to delete course');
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

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Courses</h1>
        <Link to="/courses/new" className="btn btn-primary">
          <i className="bi bi-plus-circle"></i> Add New Course
        </Link>
      </div>

      {courses.length === 0 ? (
        <div className="alert alert-info">
          No courses found. Create your first course!
        </div>
      ) : (
        <div className="row">
          {courses.map((course) => (
            <div key={course._id} className="col-md-4 mb-4">
              <div className="card card-hover h-100">
                {course.image && (
                  <img
                    src={`http://localhost:5000${course.image}`}
                    className="card-img-top"
                    alt={course.title}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{course.title}</h5>
                  <p className="card-text text-muted">{course.instructor}</p>
                  <p className="card-text">{course.description.substring(0, 100)}...</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      {course.duration} hours • ${course.price}
                    </small>
                    <span className="badge bg-secondary">{course.category}</span>
                  </div>
                </div>
                <div className="card-footer">
                  <div className="btn-group w-100" role="group">
                    <Link
                      to={`/courses/${course._id}`}
                      className="btn btn-sm btn-outline-primary"
                    >
                      View
                    </Link>
                    <Link
                      to={`/courses/edit/${course._id}`}
                      className="btn btn-sm btn-outline-warning"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(course._id)}
                      className="btn btn-sm btn-outline-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseList;
