import React, { useEffect, useRef, useState } from 'react'
import { auth,db } from '../firebase'
import { addDoc, collection,getDocs,onSnapshot,serverTimestamp,query,where,orderBy } from 'firebase/firestore';
import Messsage from '../components/Messsage';
import EmojiPicker from 'emoji-picker-react';


const ChatPage = ({room,setRoom}) => {
  const [text,setText]=useState("");
  const[messages,setMessages]=useState([]);
  const lastMsg=useRef();
  const [isOpen,setIsOpen]=useState(false);
  const handleSubmit =async (e)=>{
    e.preventDefault();

    setIsOpen(false)


   setText("");

    if(text.trim()==="") return;

   const messagesCol= collection(db,"messages");

   await addDoc(messagesCol,{
    text,
    room,
    author:{
      id:auth.currentUser.uid,
      name:auth.currentUser.displayName,
      photo:auth.currentUser.photoURL,
    },
    createdAt:serverTimestamp(),
   })

   

  }

  useEffect(()=>{
    const messagesCol=collection(db,"messages");

  const q=  query(messagesCol,where("room","==",room),orderBy("createdAt","asc"))

const unsub=onSnapshot(q,(data)=>{
  let temp =[];
  data.docs.forEach((doc)=>{
    temp.push(doc.data());
  })

  setMessages(temp);
   })
return()=>{
    unsub();
  }
  },[]);

  useEffect(()=>{
    lastMsg.current?.scrollIntoView({ behavior: "smooth" });

  },[messages])


  return (
    <div className='chat-page'>
      <header>
        <p>{auth.currentUser.displayName}</p>
        <p>{room}</p>
        <button onClick={()=> setRoom(null)}>Farklı Oda</button>
      </header>
      
      <main>
        {messages.length < 1 ?
        <div className='warn'>
          <p>Sohbete ilk mesajı gönderin</p>
        </div>: messages.map((data,key)=> <Messsage key={key} data={data}/>
         
        )}
        <div ref={lastMsg}/>
      </main>

      <form onSubmit={handleSubmit} className='msg-form'>
        <input value={text} onChange={(e)=>setText(e.target.value)} placeholder='mesajınızı yazınız' type="text" />
        <div>
        <EmojiPicker onEmojiClick={(e)=>{
          setText(text+e.emoji)
        }} open={isOpen}
        skinTonePickerLocation='PREVIEW'/>
        <button onClick={()=>setIsOpen(!isOpen)}type='button'>😀</button>
        </div>
        <button type='submit'>Gönder</button>
      </form>
    </div>
  )
}

export default ChatPage
