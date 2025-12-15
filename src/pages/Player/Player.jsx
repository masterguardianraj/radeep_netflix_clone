import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import {useParams,useNavigate} from 'react-router-dom'

const Player = () => {
  const {id}=useParams();
const navigate=useNavigate()

  const [apiData,setApiData]=useState(
    {
      name:"",
      key:"",
      published_at:"",
      typeof:""
    }
  )
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNjgzY2RmNmJhMzk1MTZkMzk2N2Q1ODBiYWY4NTMwOCIsIm5iZiI6MTc2MjkyODE3Mi44NzIsInN1YiI6IjY5MTQyNjJjMjc2OGE5OGU2MmMwNmQwNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.sHFgJ_neam0jLlzQwk7NBHYuE0u-Kb_MJWJywR_-yOM'
    }
  };
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results[0]))
    .catch(err => console.error(err));
  },[])
  
  
  return (
    <div className='player'>
     <img src={back_arrow_icon} alt="back" className='back-arrow' onClick={()=>navigate(-1)}/>
      <iframe width='90%' height='90%'
       src={`https://www.youtube.com/embed/${apiData.key}`}
        title='trailer' frameBorder='0' allowFullScreen
        ></iframe>
        <div className='player-info'>
          <p>{apiData.published_at.slice(0,10)}</p>
          <p>{apiData.name}</p>
          <p>{apiData.type}</p>
          <p></p>

        </div>
    </div>
  )
}

export default Player