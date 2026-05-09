import React from 'react'
import { auth } from '../firebase';

const Messsage = ({data}) => {
    if(auth.currentUser.uid===data?.author?.id){
        return <div className='msg-user'>{data.text}</div>
    }

    
  return (
    <div className='msg-other'>
     <div>
        <img src={data?.author?.photo} alt="profile" />
        <span>{data?.author?.name}</span>
     </div>
     <p className="msg-text">{data.text}</p>
    </div>
  )
}

export default Messsage
