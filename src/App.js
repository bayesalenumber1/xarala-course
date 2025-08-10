// App.js
import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import CourseCard from "./components/CourseCard";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true); // état pour chargement

  useEffect(() => {
    fetch("https://backend.xarala.co/api/v1/course/")
      .then(res => res.json())
      .then(data => {
        setCourses(data || []); // data est un tableau direct
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {loading && <p>Chargement des cours...</p>}
        {!loading && courses.length === 0 && <p>Aucun cours trouvé.</p>}
        {!loading && courses.length > 0 && courses.map(course => (
          <CourseCard key={course.id || course.title} course={course} />
        ))}
      </div>
    </div>
  );
}

export default App;
