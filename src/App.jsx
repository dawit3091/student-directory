import { useState } from "react";

import StudentList from "./components/StudentList";

const initialStudents = [
  { studentId: "UGR/36694/17", name: "dawit Amare", email: "dawita471@gmail.com",
    course: "Full-Stack Development", avatar: "https://i.pravatar.cc/100?img=1" },
  { studentId: "UGR/12345/18", name: "Sara Tesfaye", email: "sara@example.com",
    course: "UI/UX Design", avatar: "https://i.pravatar.cc/100?img=5" },
  { studentId: "UGR/67890/19", name: "Hana Alemu", email: "hana@example.com",
    course: "software Engineering", avatar: "https://i.pravatar.cc/100?img=9" },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  return (
    <>
      <h1>Student Directory</h1>
      
      <StudentList students={students} />
    </>
  );
}

export default App;