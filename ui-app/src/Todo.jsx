import DecisionTable from "./Decision";
import "./Todo.css";
import { useState } from "react";
import axios from "axios";
import { API_URL } from "./APICall";


function Todo() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [courses, setCoures] = useState("");
    const [email, setEmail] = useState("");
    const [joinedDate, setJoinedData] = useState("");
  const [student,setStudent]=useState([])
  const[isEdit , setIsEdit]=useState(null)

  
  const handletextChange = (e) => {
    setName(e.target.value);
  };
  const ageChange = (e) => {
    setAge(e.target.value);
  };
  const genderChange = (e) => {
    setGender(e.target.value);
  };
  const courseChange = (e) => {
    setCoures(e.target.value);
  };

  const getStudents = async()=>{
    try {
      
    
   const studentDetails = await axios.get(`${API_URL}get-student`)
   setStudent(studentDetails.data)
   } catch (error) {
      console.log(error)
    }
  }

const handleSubmit = async()=>{
  try {
    
  
    if(!name || !age || !gender || !courses || !email || !joinedDate){
        return alert("please enter all the fields")
    }

    const newStudent = {NAME:name,AGE:age,GENDER:gender,COURSE:courses,EMAIL:email,JOINED_DATE:joinedDate}

    if (isEdit !== null){
        // const updtadStudent= [...student]
        // updtadStudent[isEdit] = newStudent
        // setStudent(updtadStudent)
             const response = await axios.put(`${API_URL}edit-student/${email}`,newStudent)
             if(response.data){
      getStudents()
    }
        setIsEdit(null)
    }
    else{
    // setStudent([...student,newStudent])
    const response = await axios.post(`${API_URL}add-student`,newStudent)
    if(response.data){
      getStudents()
    }
    
    }
    setName("")
    setAge("")
    setGender("")
    setCoures("")
    setEmail("")
    setJoinedData("")
    } catch (error) {
    console.log(error)
  }
}

const handleEdit=(edit)=>{
    setIsEdit(edit)
setName(student[edit].NAME)
setAge(student[edit].AGE)
setGender(student[edit].GENDER)
setCoures(student[edit].COURSE)
setEmail(student[edit].EMAIL)
setJoinedData(student[edit].JOINED_DATE)

}

const handleDelete =async(del) =>{
    
// let deleteStudent = student.filter((_,i)=>(
//     i !== del
// ))

// setStudent(deleteStudent)
try {
  

const email = student[del].EMAIL
const deletstud = await axios.delete(`${API_URL}delete-student/${email}`)
if(deletstud.data){
getStudents()
}
} catch (error) {
  console.log(error)
}
}
  return (
    <div className="outerContainer">
      <h1 className="title">ADD Student Admission</h1>
      <div className="form-Container">
        <div className="form-input">
          <label>Name :</label>
          <input value={name} name="fname" onChange={handletextChange} />
        </div>
        <div className="form-input">
          <label>age :</label>
          <input value={age} name="age" onChange={ageChange} />
        </div>
        <div className="form-input">
          <label>sex :</label>
          <select
            value={gender}
            name="sex"
            placeholder="select sex"
            onChange={genderChange}
          >
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>
        <div className="form-input">
          <label>course :</label>
          <input value={courses} name="course" onChange={courseChange} />
        </div>
        <div className="form-input">
          <label>Email :</label>
          <input value={email} name="email" onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div className="form-input">
          <label>Joined Date :</label>
          <input type="date"  value={joinedDate} onChange={(e)=>setJoinedData(e.target.value)} />
        </div>
      </div>

      <button onClick={handleSubmit}>{isEdit !== null ? "Update" :"Submit"}</button>
      <DecisionTable addedStudents={student} onEdit={handleEdit} onDelete={handleDelete}/>
    </div>
  );
}

export default Todo;
