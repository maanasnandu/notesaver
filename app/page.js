import Login from '@/components/Login'
import Image from 'next/image'
export default function Home () {
  return (
    <main id='hero'>
      <div className='hero-img'>
        <img src='hero-img.png' />
      </div>
      <div className='hero-login'>
        
        <Login />
      </div>
    </main>
  )
}
