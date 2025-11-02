import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { materialsAPI } from '../services/api';

const MaterialList = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      setLoading(true);
      const response = await materialsAPI.getAll();
      setMaterials(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load materials');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      try {
        await materialsAPI.delete(id);
        fetchMaterials();
      } catch (err) {
        alert('Failed to delete material');
        console.error(err);
      }
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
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
        <h1>Course Materials</h1>
        <Link to="/materials/new" className="btn btn-primary">
          <i className="bi bi-plus-circle"></i> Add New Material
        </Link>
      </div>

      {materials.length === 0 ? (
        <div className="alert alert-info">
          No materials found. Upload your first material!
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-dark">
              <tr>
                <th>Title</th>
                <th>Course</th>
                <th>File Name</th>
                <th>Size</th>
                <th>Uploaded</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((material) => (
                <tr key={material._id}>
                  <td>{material.title}</td>
                  <td>
                    {material.courseId ? (
                      <Link to={`/courses/${material.courseId._id || material.courseId}`}>
                        {material.courseId.title || 'N/A'}
                      </Link>
                    ) : (
                      'N/A'
                    )}
                  </td>
                  <td>{material.fileName}</td>
                  <td>{formatFileSize(material.fileSize)}</td>
                  <td>{new Date(material.uploadedAt).toLocaleDateString()}</td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <a
                        href={`http://localhost:5000${material.fileUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-primary"
                      >
                        Download
                      </a>
                      <Link
                        to={`/materials/edit/${material._id}`}
                        className="btn btn-outline-warning"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(material._id)}
                        className="btn btn-outline-danger"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MaterialList;
