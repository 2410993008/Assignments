function StudentCard({ name, age, course }) {
  return (
    <div className="student-card">
      <h3 className="student-name">{name}</h3>
      <p className="student-details">
        Age: {age} | Course: {course}
      </p>
    </div>
  );
}

export default StudentCard;
