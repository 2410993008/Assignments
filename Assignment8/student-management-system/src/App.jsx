import { useState } from "react";
import StudentCard from "./StudentCard.jsx";

const COURSES = ["Java", "React", "Python"];

function App() {
  // Array of student records
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", age: 22, course: "Java" },
    { id: 2, name: "Priya", age: 21, course: "React" },
  ]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState(COURSES[0]);

  const handleSubmit = (e) => {
    e.preventDefault(); 

    if (!name.trim() || !age) return;

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      age: Number(age),
      course,
    };

    setStudents([...students, newStudent]); 

    
    setName("");
    setAge("");
    setCourse(COURSES[0]);
  };

  const isFormValid = name.trim() !== "" && age !== "";

  return (
    <div className="app">
      <h1>Student Management System</h1>

      <form className="student-form" onSubmit={handleSubmit}>
        <h2>Add New Student</h2>

        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter age"
          min="1"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <select value={course} onChange={(e) => setCourse(e.target.value)}>
          {COURSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <button type="submit" disabled={!isFormValid}>
          Add Student
        </button>
      </form>

      <section className="student-list">
        <h2>Student List ({students.length})</h2>

        {students.length === 0 && (
          <p className="empty">No students yet. Add one using the form above.</p>
        )}

        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            age={student.age}
            course={student.course}
          />
        ))}
      </section>
    </div>
  );
}

export default App;
