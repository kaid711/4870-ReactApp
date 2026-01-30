import StudentList from "../components/StudentList";
import AddStudentForm from "../components/AddStudentForm";

const StudentListPage = () => {
  return (
    <section>
      <h1>Student List Page</h1>
     
      <div>
      <StudentList exceptId={56} />
      </div>
         <div style={{ width: "50%", float: "left" }}>
        <hr />
        <AddStudentForm />
      </div>
    </section>
  );
};
export default StudentListPage;
