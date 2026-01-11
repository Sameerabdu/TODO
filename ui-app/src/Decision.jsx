import ModeEdit from "@mui/icons-material/ModeEdit";
import DeleteForever from "@mui/icons-material/DeleteForever";
import "./Todo.css";

function DecisionTable({ addedStudents ,onEdit,onDelete}) {
  const tableHeading = ["Name", "Age", "Gender", "Course", "Email","Joined Date","Edit", "Delete"];

  return (
    <table className="decision-table">
      <thead>
        <tr>
          {tableHeading.map((t, i) => (
            <th key={i}>{t}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {addedStudents?.map((student, i) => (
          <tr key={i}>
            <td> {student?.NAME}</td>
            <td> {student?.AGE}</td>
            <td> {student?.GENDER}</td>
            <td> {student?.COURSE}</td>
            <td> {student?.EMAIL}</td>
            <td> {student?.JOINED_DATE}</td>
            <td>
              <ModeEdit onClick={()=>onEdit(i)}/>
            </td>
            <td>
              <DeleteForever onClick={()=>onDelete(i)}/>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DecisionTable;
