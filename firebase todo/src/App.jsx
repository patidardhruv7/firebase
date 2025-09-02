import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { db } from "./config/firebase";

const App = () => {
  const [inputText, setInputText] = useState("");                 
  const [todoData, setTodoData] = useState([]);   
  const [editId, setEditId] = useState("");
  const [boolean, setBoolean] = useState(false);

  const database = collection(db, "mydata");

  async function handleAdd(){
    if (!inputText.trim()) {
      alert("Enter your task first");
      return;
    }
    try {
      await addDoc(database, { todo: inputText });
      alert("Task added successfully");
    } catch (error) {
      alert("message", error);
    }
    getData();
    setInputText("");
  }

  async function getData() {
    const data = await getDocs(database);
    setTodoData(data.docs.map((doc) => ({
        id: doc.id,...doc.data()}))
    );
  }

  async function handleDelete(id) {
    let deleteData = doc(database, id);
    await deleteDoc(deleteData);
    alert("Task deleted successfully");
    getData();
  }

  function handleEdit(data) {
    setInputText(data.todo);
    setBoolean(true);
    setEditId(data.id);
  }

  async function handleUpdate() {
    if (!inputText.trim()) {
      alert("Enter Text First");
      return;
    }
    let updateData = doc(database, editId);
    await updateDoc(updateData, { todo: inputText });
    alert("Task updated successfully");
    setBoolean(false);
    setInputText("");
    getData();
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-tr from-purple-100 via-indigo-100 to-blue-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8">
        
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-indigo-700 text-center mb-6">
          ✨ Todo List
        </h1>

        {/* Input + Button */}
        <div className="flex mb-6 shadow-md rounded-lg overflow-hidden">
          <input 
            type="text"
            placeholder="Enter your task..."
            value={inputText} 
            onChange={(e) => setInputText(e.target.value)} 
            className="flex-grow px-4 py-3 text-gray-800 border-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {boolean ? (
            <button 
              onClick={handleUpdate}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 font-semibold transition-colors"
            >
              Update
            </button>
          ) : (
            <button 
              onClick={handleAdd}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 font-semibold transition-colors"
            >
              Add
            </button>
          )}
        </div>

        {/* Task List */}
        <div>
          {todoData.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-xl">
              <h2 className="text-lg font-medium text-gray-600">No tasks added yet</h2>
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-700 mb-3">Your Tasks</h2>
              {todoData.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-center justify-between bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-all"
                >
                  <p className="text-gray-800 font-medium">{item.todo}</p>
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => handleEdit(item)}
                      className="px-3 py-1 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-lg hover:bg-indigo-200 transition"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="px-3 py-1 text-sm font-medium text-red-600 bg-red-100 rounded-lg hover:bg-red-200 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
