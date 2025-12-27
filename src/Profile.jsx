import { useEffect, useState } from 'react'
import axios from 'axios'

function Profile() {

    const [profile, setprofile] = useState(null)

    const [follower,setfollower]=useState([]);

    const [unfollow,setunfollow]=useState(0)

    useEffect(() => {
        axios.get('http://localhost:3000/profile')
            .then(data => { setprofile(data.data[0]);console.log(data.data)})
         //   {console.log(profile)}
            .catch(err=>console.log(err))


            axios.get('http://localhost:3000/followers')
            .then(data=>{setfollower(data.data)})
            .catch(err=> console.log(err))

    },[unfollow]);

    function handlechange(e){
        setprofile(prev =>({
            ...prev,
            [e.target.name]:e.target.value
        }))

    }

    const handleupdate= async ()=>{
        axios.put('http://localhost:3000/profile',profile)
        .then(console.log("updated"))
        .catch(err =>console.log(err))
    }

    const handleunfollow=async(id)=>{
        axios.delete(`http://localhost:3000/followers/${id}`)
        .then(alert("unfollowed"))
        .then(setunfollow(!unfollow))
        .catch(err=>console.log(err))
    }

    return (
        <div className='m-5'>
            {profile ? (
                <div>
                    <img src={profile.profilePic} className='profile rounded-circle' />
                    <h5>{profile.username}</h5>{console.log(profile.username)}
                    <input type="text" 
                        value={profile.username}
                        name="username" 
                        className='form-control my-4' 
                        onChange={handlechange}
                    />

                    <input type="text"
                        name='profilePic'
                        value={profile.profilePic}
                         className='form-control'
                         onChange={handlechange}
                        />

                        <button className='btn btn-primary my-4' onClick={handleupdate}>Update </button>
                    
                </div>
            ) : (
                <div>Loading</div>
            )}


            {follower.length>0 ?(
                follower.map(follower=>(
                    <div key={follower.id} className='d-flex my-2'>
                        {follower.username}
                        <button className='btn btn-secondary ms-auto' onClick={()=>{handleunfollow(follower.id)}}>Unfollow</button>
                    </div>
                ))
            ):(
                <div>loading followers</div>
            )}

        </div>
    )
}

export default Profile

