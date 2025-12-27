import React, { useEffect, useState } from 'react'
import { data, Link, useParams,useNavigate } from 'react-router-dom'

function Viewstory() {

    const {id,tot}=useParams();


    const [story,setstory]=useState(null);
    const navigate=useNavigate();

    useEffect(()=>{
        fetch(`http://localhost:3000/story/${id}`)
        .then(data=>data.json())
        .then(data=>setstory(data))
        .catch(err=>(console.log(err)))
    },[id])


    if (id>tot || id<=0){
      navigate('/')
    }
    
  return (
    <div>
        {story ?<div className='d-flex justify-content-center align-items-center'>
          <Link to={`/story/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
          <img className='vh-100 ' src={story.image} alt="story" />
          <Link to={`/story/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>
        </div>:<div>Loading</div>}

    </div>
  )
}

export default Viewstory