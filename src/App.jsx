import { useState } from "react";

import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";

import Header from "./components/Header";
import "./App.css";

const initialStudents = [
  { studentId: "UGR/36694/17", name: "dawit Amare", email: "dawita471@gmail.com",
    course: "Software Engineering", avatar: "https://i.pravatar.cc/100?img=1" },
  { studentId: "UGR/12345/18", name: "Sara Tesfaye", email: "sara@example.com",
    course: "electrical school", avatar: "https://i.pravatar.cc/100?img=5" },
  { studentId: "UGR/67890/19", name: "Hana Alemu", email: "hana@example.com",
    course: "pre engineering", avatar: "https://i.pravatar.cc/100?img=9" },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");

  const query = search.toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query)
  );

  return (
    <>
     <Header count={filteredStudents.length} />
      <SearchBar search={search} onSearchChange={setSearch} />
      <StudentList students={filteredStudents} />
    </>
  );
}
export default App;