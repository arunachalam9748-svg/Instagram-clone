import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Suggetion() {

  const [profile,setprofile]=useState(null);
  const [suggetion,setsuggetion]=useState([]);

  useEffect(()=>{
    fetch("http://localhost:3000/profile").
    then(data =>data.json()).
    then(data => setprofile(data)).
    catch(err => console.log(err))

    fetch("http://localhost:3000/suggetions").
    then(data =>data.json()).
    then(data => setsuggetion(data)).
    catch(err => console.log(err))
  },[]);


  const handlefollow=async(id,username)=>{
    axios.post('http://localhost:3000/followers',{"id":id,"username":username})
    .then(alert("Followed"))
    .catch(err => console.log(err))
  }
  return (
   
    <div>
      <div className='suggetion w-75 m-4'>
          {profile ?
    <div className='d-flex'> 
      <img className='dp rounded-circle' src={profile.profilePic} alt="profilepic" />
         <h5>{profile.username}</h5>
         <small className='ms-auto text-primary'>Switch</small>
         </div>
         :
         <p>Loading</p>
          }


          <div className='d-flex'>
            <p>Suggested for you</p>
            <b className='ms-auto'>See All</b>
          </div>



           {suggetion.length>0 ?(
            <div>
               {suggetion.map((suggetions)=>(
                <div  key={suggetions.id}>
                    <div className='d-flex'> 
                        <img className='dp rounded-circle' src={suggetions.profilePic} alt="profilepic" />
                        <h5>{suggetions.username}</h5>
                        <a className='text-primary ms-auto' onClick={()=>{handlefollow(suggetion.id,suggetion.username)}}>Follow</a>
                    </div>
                    
                </div>
               ))}
            </div>
        ):(
            <div>Loading</div>
        )
    }

      </div>
     
    
         </div>
         
  )
}

export default Suggetion