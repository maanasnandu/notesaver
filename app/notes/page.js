'use client' //use this if a component needs to be built on client side instead of server side
//to envoke react useState or hooks we need to indicate next js to render page client side by using use cclient
import Editor from '@/components/Editor'
import MDX from '@/components/MDX'
import SideNav from '@/components/SideNav'
import { useState } from 'react'

function NoteFunction () {
  //need use client for using use state
  const [isView, setIsViewChanged] = useState(false)
 const [text, setText] = useState('');
 const [showNav, setShowNav] = useState(false)

  function handleViewToggle () {
    console.log('View is: ', isView)

    setIsViewChanged(!isView)
  }

  function handleShowNav(){
    setShowNav(!showNav)
  }

  

  return (
    <main id='notes'>
      <SideNav showNav={showNav} setShowNav={setShowNav}  />
      {!isView ? (
        <Editor isView={isView} handleViewToggle={handleViewToggle}  text={text} setText={setText} handleShowNav={handleShowNav}/>
      ) : (
        <MDX isView={isView} handleViewToggle={handleViewToggle} text={text} handleShowNav={handleShowNav}/>
      )}
    </main>
  )
}

export default NoteFunction
