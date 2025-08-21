import React from 'react'

export default function TopNav (props) {
  const { isView, handleViewToggle, handleShowNav } = props
  return (
    <>
      <div className='notes-btn'>
        <button onClick={handleShowNav}>
          <i className='fa-solid fa-bars'></i>
        </button>

        <button className='card-button-secondary'>
          <h6>Save</h6>
          <i className='fa-solid fa-floppy-disk'></i>
        </button>

        <button onClick={handleViewToggle} className='card-button-secondary'>
          {isView ? (
            <>
              <h6>Edit</h6>
              <i className='fa-solid fa-pencil'></i>
            </>
          ) : (
            <>
              <h6>View Post</h6>
              <i className='fa-solid fa-eye'></i>
            </>
          )}
        </button>
      </div>

      <div className='full-line'></div>
    </>
  )
}
