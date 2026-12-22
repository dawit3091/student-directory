function StudentCard({ name, avatar, email, course, studentId }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} />
      <h2>{name}</h2>
      <p>{email}</p>
      <p>{course}</p>
      <p>ID: {studentId}</p>
    </div>
  );
}

export default StudentCard;