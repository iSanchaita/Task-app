import axios from 'axios';
import React, { useState } from 'react'

const TaskBot = () => {
    const [prompt,setPrompt] = useState("");
    const [loading,setLoading] = useState(false);
    const [result,setResult] = useState("");

    const handlePrompt = (e)=>setPrompt(e.target.value);

    async function sendPrompt(event){
          event.preventDefault();
          console.log(prompt);
          setLoading(true);
          let data =  await runAgent();
          console.log(data);
          setResult(data);
          setLoading(false); 
    }

const API_KEY = import.meta.env.VITE_OPENAI_KEY;
    async function addTask(title,desc,user_id){
          try{
             var dataToSubmit = { title,desc,user_id };
             let response = await axios.post("http://localhost:5000/tasks",dataToSubmit);
             if(!response.data) alert("Unable to add new Task");
             else alert("new task successfully added");
          }catch(error){
              console.log(error);
          }
    }

    async function getAllTasks(user_id){
        try{
            let response = await axios.get("http://localhost:5000/tasks?user_id="+user_id);
            return response.data;
        }catch(error){
            console.log(error);
        }
    }

    async function runAgent() {
      try {
        const response = await axios.post(
          "https://api.openai.com/v1/chat/completions",
          {
            model: "gpt-4.1-mini",
            messages: [{ role: "user", content: prompt }],
            tools: [
              {
                type: "function",
                function: {
                  name: "addTask",
                  description: "adding new task to db.json",
                  parameters: {
                    type: "object",
                    properties: {
                      title: { type: "string" },
                      desc: { type: "string" },
                      user_id: { type: "string" }
                    },
                    required: ["title", "desc", "user_id"]
                  }
                }
              },
              {
                type: "function",
                function: {
                  name: "getAllTasks",
                  description: "getting all tasks by user_id from db.json",
                  parameters: {
                    type: "object",
                    properties: {
                      user_id: { type: "string" }
                    },
                    required: ["user_id"]
                  }
                }
              }
            ]
          },
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${OPENAI_KEY}`
            }
          }
        );

        const data = response.data;
        const msg = data.choices[0].message;

        if (msg.tool_calls) {
          const tool = msg.tool_calls[0];
          const functionName = tool.function.name;
          const params = JSON.parse(tool.function.arguments || "{}");

          if (functionName === "addTask") {
            addTask(params.title, params.desc, params.user_id);
            return "Task added successfully";
          }else if(functionName=="getAllTasks"){
              let data = await getAllTasks(params.user_id);
              return JSON.stringify(data);
          }
        } else {
          return msg.content;
        }

      } catch (error) {
        console.log(error);
      }
    }

  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(135deg,#1d2671,#c33764)",
      padding:"30px"
    }}>

    <div className='container' style={{
      maxWidth:"700px",
      margin:"auto",
      background:"#ffffff",
      padding:"25px",
      borderRadius:"15px",
      boxShadow:"0 10px 25px rgba(0,0,0,0.2)"
    }}>

        <header className="modal-header" style={{
          borderBottom:"none",
          marginBottom:"15px"
        }}>
            <h4 style={{
              color:"#c33764",
              fontWeight:"bold"
            }}>
              🤖 Ask TaskBot
            </h4>
        </header>

        <form onSubmit={sendPrompt}>
        <div className="form-group mb-3">
              <textarea
                name="taskBot"
                onChange={handlePrompt}
                required
                className='form-control'
                rows="6"
                style={{
                  borderRadius:"10px",
                  border:"2px solid #c33764"
                }}
              ></textarea>
        </div>

        <div className="form-group mb-3 text-center">
            <button className='btn'
              style={{
                background:"#1d2671",
                color:"#fff",
                padding:"8px 20px",
                borderRadius:"8px"
              }}>
              Send
            </button>
        </div>
        </form>

      {loading && (
        <p style={{color:"#1d2671", fontWeight:"bold"}}>
          ⏳ Please wait AI is thinking...
        </p>
      )}

      {!loading && result && (
        <div style={{
          marginTop:"15px",
          padding:"15px",
          background:"#f3f3f3",
          borderRadius:"10px",
          borderLeft:"5px solid #c33764"
        }}>
          {result}
        </div>
      )}

    </div>
    </div>
  )
}

export default TaskBot