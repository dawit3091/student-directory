import StudentCard from "./components/StudentCard";

function App() {
  return (
    <>
      <h1>Student Directory</h1>
      <StudentCard 
        name="dawit" 
        avatar="https://i.pravatar.cc/100?img=1" 
        email="dawita471@gmail.com" 
        course="Full-Stack Development" 
        studentId="UGR/36694/17" 
      />
      <StudentCard 
        name="abebe" 
        avatar="https://i.pravatar.cc/100?img=2" 
        email="abebe@example.com" 
        course="Data Science" 
        studentId="UGR/12345/18" 
      />
    </>
  );
}

export default App;