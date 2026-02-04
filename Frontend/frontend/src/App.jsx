import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
  const [data, setdata] = useState([
  ]);

function fetchNotes() {
  axios
    .get("https://practice-first-fullstack.onrender.com/api/notes")
    .then((res) => {
      console.log("Data Fetched", res.data.notes);
      setdata(res.data.notes);
    });
}

function handleSubmit(e){
  e.preventDefault()
  const { Title, Description } = e.target.elements;
  
  axios
    .post("https://practice-first-fullstack.onrender.com/api/notes", {
      title: Title.value,
      description: Description.value,
    })
    .then((res) => {
      console.log(res.data);
      fetchNotes();
    });
}

function deleteNote(noteId){
  console.log("Delete Note Requested")
  console.log(noteId)

  axios
    .delete("https://practice-first-fullstack.onrender.com" + noteId)
    .then((res) => {
      console.log("Note Deleted");
      console.log(res);
      fetchNotes();
    });
}

  useEffect(() => {
   fetchNotes()
  }, []);



  return (
    <>

<form className="bg-emerald-950"
onSubmit={handleSubmit}>
  <input type="text" placeholder="Title" name="Title" />
  <input type="text" placeholder="Description" name="Description" />
  <button className="cursor-pointer">Submit</button>
</form>

      <div className="flex justify-start p-10 gap-10 w-full h-full items-start flex-wrap ">
        {data.map((elem, idx) => {
          return (
            <div
              className=" flex flex-col gap-2 bg-gray-900 h-[160px] w-[500px] p-10 rounded-2xl justify-start items-start"
              key={idx}
            >
              <h1 className="text-amber-300">{elem.title}</h1>
              <p className="text-yellow-50">{elem.description}</p>
              <button className="text-white bg-red-600 rounded-2xl px-4 py-1 cursor-pointer"
              onClick={() =>{
                deleteNote(elem._id)
              }}>Delete</button>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default App;
