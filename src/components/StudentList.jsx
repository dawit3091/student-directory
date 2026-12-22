import StudentCard from "./StudentCard";

function StudentList({ students }) {
  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.studentId}
          name={student.name}
          studentId={student.studentId}
          avatar={student.avatar}
          email={student.email}
          course={student.course}
          
        />
      ))}
    </div>
  );
}

export default StudentList;