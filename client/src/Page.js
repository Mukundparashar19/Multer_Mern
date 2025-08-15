import React, { useState,useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from 'axios'

export default function Page() {
  const { register, handleSubmit } = useForm();
  const [ Data, setData] = useState([])

  const onSubmit = async(data) => {
    // console.log("Form Data:", data);
    // console.log("Selected File:", data.photo[0]); // first file

    const formData = new FormData();
    formData.append('name',data.name);
    formData.append('photo',data.photo[0]) // img

    await axios.post('http://localhost:5555/udImg',formData)
    .then((res)=> {
      console.log(res.data.status)
       showImg()
    })
    .catch((err)=>console.log(err))

  };
  
const showImg = ()=>{
 axios.get('http://localhost:5555/getImg')
    .then(res => setData(res.data))
    .catch(err => console.log(err))
}

  useEffect(()=>{
   showImg()
  },[])




  return (
    <div className="container mt-5">
      <h2>Upload and display</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Name Input */}
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            {...register("name")}
            className="form-control"
            placeholder="Enter your name"
          />
        </div>

        {/* Photo Input */}
        <div className="mb-3">
          <label className="form-label">Photo</label>
          <input type="file" {...register("photo")} className="form-control" />
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>

    { Data.map((item,index)=> ( <img
        src={`http://localhost:5555/${item.photo}`}
        key={index}
        alt="Girl in a jacket"
        width="400"
        height="400"
        className="my-4 mx-2"
      ></img>       
      ))}
    </div>
  );
}
