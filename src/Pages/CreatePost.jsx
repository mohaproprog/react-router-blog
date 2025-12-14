import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
function CreatePost() {

  const { setPosts}= useOutletContext();
  const [postValue,setPostValue]= useState({
    title:"",
    content:"",
  })
  const [counter,setCounter] = useState(1);

  const handleSubmit = (e) => {
  e.preventDefault();

  const newValue = {
    id: counter,   // only counter defines the id
    ...postValue
  };

  setPosts(prev => [...prev, newValue]);
  setCounter(prev => prev + 1);          
  setPostValue({ title: "", content: "" }); // reset form
};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPostValue(prev => ({ ...prev, [name]: value }));
  };
  

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-xl rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Create Post
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter post title"
              name='title'
              value={postValue.title}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Content
            </label>
            <textarea
            value={postValue.content}
            name='content'
            onChange={handleChange}
              rows="5"
              placeholder="Write your post here..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Create Post
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreatePost
