import { useState, useEffect } from "react";
import axios from 'axios';
function App() {
  const [comp,setComp] = useState("");
  const [pack,setPack] = useState("");
  const [name,setName] = useState("");
  const [dept,setDept] = useState("");
  const [status,setStatus] = useState("");
  const [students,setStudents] = useState([]);

  const [id,setId] = useState("")

  const createData = async () => {
    console.log(comp,pack,name,dept,status)
    // fetch 
    // axios - npm install axios
    let place = {
      comp,pack,name,dept,status
    }
    await axios.post("http://localhost:3000/create",place)
    alert("Success")
    setComp("")
    setPack("")
    setName("")
    setDept("")
    setStatus("")
  }

  const getData = async () => {
    const user_data = await axios.get("http://localhost:3000/")
    // console.log(user_data.data.data)
    setStudents(user_data.data.data)

  }

  useEffect(() => {
    getData();
  },[])


  const deleteData = async (place_id) => {
    console.log(place_id)

    await axios.delete(`http://localhost:3000/delete/${place_id}`)

    alert("Deleted")

    getData()
  }

  const updateData = async () => {
     let place = {
      comp,pack,name,dept,status
    }
    const update = await axios.put(`http://localhost:3000/update/${id}`,place)

    alert("Updated");

    getData()
    setComp("")
    setPack("")
    setName("")
    setDept("")
    setStatus("")
    setId("")
  }

  const editData = async (place) => {
    // console.log(place)
    setComp(place.comp)
    setPack(place.pack)
    setName(place.name)
    setDept(place.dept)
    setStatus(place.status)

    setId(place._id)
  }
  return (
    <>
      <div>
        <h1>Placement crud</h1>
        <input type="text" placeholder="Company Name" value={comp} onChange={(e) => setComp(e.target.value)} />
        <br/><br/>

      
        <input type="text" placeholder="Package" value={pack} onChange={(e) => setPack(e.target.value)} />
        <br/><br/>
         <input type="text" placeholder="Student Name" value={name} onChange={(e) => setName(e.target.value)} />
        <br/><br/>
         <input type="text" placeholder="Dept" value={dept} onChange={(e) => setDept(e.target.value)} />
         
        <br/><br/>

         <input type="text" placeholder="Status" value={status} onChange={(e) => setStatus(e.target.value)} />
        <br/><br/>

        {/* <button onClick={createData}>Add</button> */}

        {id===""?<button onClick={createData}>Add</button> : <button onClick={updateData}>Update</button>}
      
       
    </div>


    <br/>

    <table border={1}>
      <tr>
        <th>Company name</th>
        <th>Package</th>
        <th>Student Name</th>
        <th>Dept</th>
        <th>Status</th>
        <th colSpan={2}>Actions</th>
      </tr>
    {students.map((item) => (
      <tr>
        <td>{item.comp}</td>
        <td>{item.pack}</td>
        <td>{item.name}</td>
        <td>{item.dept}</td>
        <td>{item.status}</td>
        <td>
          <button onClick={() => editData(item)}>Update</button>
        </td>
        <td>
          <button onClick={() => deleteData(item._id)}>Delete</button>
        </td>
      </tr>
    ))}

    </table>
    
    </>
  ) 
}

export default App; 
