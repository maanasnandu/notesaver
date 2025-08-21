'use client'
import React, { useEffect, useRef } from 'react'

export default function SideNav (props) {
  const notes = ['hi', 'new guy']
  const { showNav, setShowNav } = props

  // useRef is a hook
  //ref refers to whatever element we want to target
  //in our case ref is the section element
  const ref = useRef()
  //to listen to events, fetching data
  //[ref] at the end listens to changes in ref
  //whenever ref changes, useEffect executes
  useEffect(() => {
    function handleClickedOutside (event) {
      console.log('reference is: ', ref)

      if (ref.current && !ref.current.contains(event.target)) {
        setShowNav(false)
      }
    }

    document.addEventListener('mousedown', handleClickedOutside)
    return () => {
      document.removeEventListener('mousedown')
    }
  }, [ref])

  return (
    <section ref={ref} className={'nav ' + (showNav ? '' : ' hidden-nav ')}>
      <h1 className='text-gradient'>NOTE-LY</h1>
      <h6>Easy Breezy Note Taking</h6>

      <div className='full-line'></div>

      <button>
        <h6>New Note</h6>

        <i className='fa-solid fa-plus'></i>
      </button>

      <div className='notes-list'>
        {notes.length == 0 ? (
          <p>You have 0 notes</p>
        ) : (
          notes.map((note, index) => {
            return (
              <button key={index} className='card-button-secondary list-btn'>
                <p>{note}</p>
                <small>DATETIME</small>
                <div className='delete-btn'>
                  <i className='fa-solid fa-trash-can'></i>
                </div>
              </button>
            )
          })
        )}
      </div>

      <div className='full-line'></div>

      <button>
        <h6>Logout</h6>
        <i className='fa-solid fa-arrow-right-from-bracket'></i>
      </button>
    </section>
  )
}
