import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CourseList from './components/CourseList';
import CourseForm from './components/CourseForm';
import CourseDetail from './components/CourseDetail';
import MaterialList from './components/MaterialList';
import MaterialForm from './components/MaterialForm';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="main-container">
          <Routes>
            <Route path="/" element={<CourseList />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/courses/new" element={<CourseForm />} />
            <Route path="/courses/edit/:id" element={<CourseForm />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/materials" element={<MaterialList />} />
            <Route path="/materials/new" element={<MaterialForm />} />
            <Route path="/materials/edit/:id" element={<MaterialForm />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
