import { signOut } from 'firebase/auth';
import React from 'react'
import { auth } from '../firebase';


const RoomPage = ({setIsAuth,setRoom}) => {
  const logout=()=>{
    setIsAuth(false);

    localStorage.removeItem("token");

    signOut(auth)

  };

  const handleSubmit=(e)=>{
    e.preventDefault();

   const room = e.target[0].value.toLowerCase();

   setRoom(room)
  }

  return (
     <form onSubmit={handleSubmit} className="room-page">
      <h1>Chat Odası</h1>
      <p>Hangi Odaya Gireceksiniz</p>
       
       <input type="text" placeholder='ör:haftasonu' required/>

       <button type='submit'>Odaya Gir</button>
       <button type='button' onClick={logout}>Çıkış Yap</button>

     </form>
  )
}

export default RoomPage
