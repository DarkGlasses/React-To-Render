import React from 'react'
import Button from './../components/Button';

const Home = () => {

  return (
    <div>
      <section
        className='h-screen bg-cover bg-center flex items-center justify-between text-white'
        style={{
          backgroundImage: 'url("src/img/hitler-069.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className='container mx-auto p-4'>
          <h2 className='text-8xl font-bold mb-4 text-black text-center'>Make Germany Great Again</h2>
          <p className='text-center text-black text-4xl'>Adolf Hitler is right all along</p>
          <div className='flex justify-center p-5'>
            <Button nameButton ="Click This"/>
          </div>
          
        </div>
      </section>
    </div>
  )
}

export default Home
