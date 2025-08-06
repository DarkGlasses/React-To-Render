import React from 'react'


const Card = (props) => {
    
  return (
        <>
            <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-10'>
                <div className='rounded-md overflow-hidden shadow-lg bg-white'>
                    <img className='w-full h-60 object-cover' src="src/img/tank.jpg" />
                    <div className='px-6 py-4'>
                        <h2 className='font-bold text-xl mb-2'>Tank</h2>
                        <p className='text-gray-700 text-base'>Panzerkampfwagen V</p>
                    </div>
                </div>
                <div className='rounded-md overflow-hidden shadow-lg bg-white'>
                    <img className='w-full h-60 object-cover' src="src/img/tank.jpg" />
                    <div className='px-6 py-4'>
                        <h2 className='font-bold text-xl mb-2'>Tank</h2>
                        <p className='text-gray-700 text-base'>Panzerkampfwagen V</p>
                    </div>
                </div>
                <div className='rounded-md overflow-hidden shadow-lg bg-white'>
                    <img className='w-full h-60 object-cover' src="src/img/tank.jpg" />
                    <div className='px-6 py-4'>
                        <h2 className='font-bold text-xl mb-2'>Tank</h2>
                        <p className='text-gray-700 text-base'>Panzerkampfwagen V</p>
                    </div>
                </div>
                <div className='rounded-md overflow-hidden shadow-lg bg-white'>
                    <img className='w-full h-60 object-cover' src="src/img/tank.jpg" />
                    <div className='px-6 py-4'>
                        <h2 className='font-bold text-xl mb-2'>Tank</h2>
                        <p className='text-gray-700 text-base'>Panzerkampfwagen V</p>
                    </div>
                </div>
            </div>
        </>
  )
}

export default Card
