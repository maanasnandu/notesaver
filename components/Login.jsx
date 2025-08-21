import React from 'react'

function Login () {
  return (
    <>
      <div className='login-container'>
        <h1 className='text-gradient'>Note-ly</h1>
        <h4>For Organized Note Taking</h4>
        <p>Easy Breezy Note Taker</p>
      </div>

      <div className='full-line'>
        <h6>Sign In</h6>
      </div>
      <br />
      <div>
        <p>Email</p>
        <input type='text' placeholder='Enter your email' />
      </div>
      <div>
        <p>Password</p>
        <input type='password' placeholder='***********' />
      </div>

      <button className='submit-btn'>
        <h6>Submit</h6>
      </button>

      <div className='secondary-btns-container'>
        <button className='card-button-secondary'>
          <small>Login</small>
        </button>

        <button className='card-button-secondary'>
          <small>Forgot Password</small>
        </button>
      </div>

      <div className='full-line'></div>

      <footer>
        <a href='https://github.com/maanasnandu' target='_blank'>
          <img
            src='https://itsmaanas.netlify.app/assets/hero-img-qXm_lMq0.png'
            alt=''
          />
          <h6>@maanas</h6> <i className='fa-brands fa-github-alt'></i>
        </a>
      </footer>
    </>
  )
}

export default Login
