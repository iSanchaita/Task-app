import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react'

const Tasks = () => {
   const apiUrl="http://localhost:5000/tasks";
   const [isUpdateDelete,setUpdateDelete]= useState(false);
   const [tasks,setTasks]=useState([]);

   async function loadAllTasks(){
      try{
        let response = await axios.get(apiUrl+"?user_id="+localStorage.getItem("USER-ID"));
        setTasks(response.data);
      }catch(error){
         console.log(error);
      }
   }

   useEffect(()=>{ 
      if(!localStorage.USER){
        alert("Please login to View This Page");
        window.location.href='/users';
      }
   },[localStorage.USER]);

   function logout(){
      localStorage.clear();
      alert("Logged Out !");
      window.location.href='/users';
   }

   useEffect(()=>{
      loadAllTasks();
   },[]);

  async function addTask(event){
         event.preventDefault();
         var dataToAdd = {
          title : task.title,
          desc  : task.desc,
          user_id: localStorage.getItem("USER-ID")
         }
         try{
            let response = await axios.post(apiUrl,dataToAdd);
            if(!response.data){
                  alert("Unable to add new Task");
            }else{
                alert("One Task successfully added");
                // ✅ INPUT CLEAR
                titleRef.current.value = "";
                descRef.current.value  = "";

                // ✅ STATE RESET
                setTask({});
                loadAllTasks();
            }
         }catch(error){
              console.log(error);
         }
  }

  const [task,setTask]=useState({});

  const handleChange =(e)=>{
        setTask({...task,[e.target.name]:e.target.value});
  }

   const titleRef = useRef("");
   const descRef  = useRef("");
   const idRef    = useRef("");

  const showTask = async(task_id)=>{
       try{
           let response = await axios.get(`${apiUrl}/${task_id}`);
           setUpdateDelete(true);
           titleRef.current.value = response.data?.title;
           descRef.current.value  = response.data?.desc;
           idRef.current.value    = response.data?.id; 
       }catch(error){
        console.log(error);
       }
  }

  async function updateTask(){
        var dataToUpdate = {
              title : titleRef.current.value,
              desc  : descRef.current.value,
              user_id: localStorage.getItem("USER-ID")
        };
        try {
             let response = await axios.put(`${apiUrl}/${idRef.current.value}`,dataToUpdate);
             if(!response.data){
                  alert("Unbale to Update Task");
             }else{
                alert("One task successfully Updated");
                titleRef.current.value = "";
                descRef.current.value  = "";
                idRef.current.value    = "";

                setTask({});
                setUpdateDelete(false);
                loadAllTasks();
             }
        }
        catch(error){
              console.log(error);
        }
  }

  async function deleteTask(){
       var r = confirm("Do You want to Delete This Task ?");
       if(r){
           try{
              let response = await axios.delete(`${apiUrl}/${idRef.current.value}`);
              if(!response.data){
                alert("Unable to Delete Task");
              }else{
                alert("One task successfully deleted");
                titleRef.current.value = "";
                descRef.current.value  = "";
                setTask({});
                setUpdateDelete(false);
                loadAllTasks();
              }
           }
           catch(error){
            console.log(error);
           }
       }
  } 

  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(135deg,#36d1dc,#5b86e5)",
      padding:"20px"
    }}>

    <div className='container-fluid'>

       {localStorage.USER && (
       <div style={{
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        background:"#ffffffcc",
        padding:"10px 20px",
        borderRadius:"10px",
        marginBottom:"20px"
       }}>
        <h5 style={{margin:0}}>👋 Welcome {localStorage.USER}</h5>
        <button onClick={logout}
          style={{
            background:"#ff4d4d",
            color:"#fff",
            border:"none",
            padding:"6px 15px",
            borderRadius:"8px"
          }}>
          Logout
        </button>
       </div>
     )} 

      <div style={{
        background:"#ffffffcc",
        padding:"15px",
        borderRadius:"10px",
        marginBottom:"20px"
      }}>
        <h4 style={{color:"#2c3e50", fontWeight:"bold"}}>📋 Tasks APP</h4>
      </div>

      <div className="row g-4">

        {/* TASK LIST */}
        <div className="col-lg-6">
           <div style={{
            background:"#ffffffcc",
            padding:"20px",
            borderRadius:"15px",
            boxShadow:"0 8px 20px rgba(0,0,0,0.1)"
           }}>
           <table className='table table-hover'>
            <thead style={{background:"#5b86e5", color:"#fff"}}>
                <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Description</th>
                </tr>
            </thead>
            <tbody>
                {tasks.map((task,index)=>(
                   <tr key={index} style={{cursor:"pointer"}}>
                    <td>
                      <input type="radio" name='r1' onChange={()=>showTask(task.id)}/>
                    </td>
                    <td>{task.title}</td>
                    <td>{task.desc}</td>
                </tr>
                ))}
            </tbody>
           </table>
           </div>
        </div>

        {/* FORM */}
        <div className="col-lg-6">
          <div style={{
            background:"#ffffffcc",
            padding:"25px",
            borderRadius:"15px",
            boxShadow:"0 8px 20px rgba(0,0,0,0.1)"
          }}>

               <h4 style={{
                color:isUpdateDelete ? "#e67e22" : "#27ae60",
                fontWeight:"bold",
                marginBottom:"20px"
               }}>
               {!isUpdateDelete ? "➕ Add New Task" : "✏️ Update / Delete Task"}
               </h4>

               <form onSubmit={addTask}>
               <div className="form-group mb-3">
                <label>Title</label>
                <input type="text" ref={titleRef} name="title"
                 onChange={handleChange}
                 required
                 className='form-control'
                 style={{borderRadius:"10px"}}
                />
               </div>

               <div className="form-group mb-3">
                <label>Description</label>
                <textarea name="desc"
                  ref={descRef}
                  rows="6"
                  onChange={handleChange}
                  required
                  className='form-control'
                  style={{borderRadius:"10px"}}
                ></textarea>
               </div>

               <input type="hidden" ref={idRef} />

               <div className="form-group text-center">

                {!isUpdateDelete && (
                  <button className="btn w-100"
                    style={{
                      background:"#27ae60",
                      color:"#fff",
                      borderRadius:"10px",
                      fontWeight:"bold"
                    }}>
                    Add Task
                  </button>
                )}

                {isUpdateDelete && (
                  <div style={{display:"flex", gap:"10px"}}>
                    <button type='button' onClick={updateTask}
                      style={{
                        flex:1,
                        background:"#f39c12",
                        color:"#fff",
                        border:"none",
                        padding:"10px",
                        borderRadius:"10px"
                      }}>
                      Update
                    </button>

                    <button type='button' onClick={deleteTask}
                      style={{
                        flex:1,
                        background:"#e74c3c",
                        color:"#fff",
                        border:"none",
                        padding:"10px",
                        borderRadius:"10px"
                      }}>
                      Delete
                    </button>
                  </div>
                )}

               </div>
               </form>
          </div>
        </div>

      </div>
    </div>
    </div>
  )
}

export default Tasks