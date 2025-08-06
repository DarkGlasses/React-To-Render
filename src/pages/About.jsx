import React from 'react'

const About = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br">
      <section className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-2xl space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-red-700 mb-2">Contact US</h1>
          <h2 className="text-2xl font-semibold text-gray-700">We need YOU</h2>
        </div>

        <div className="space-y-4 text-lg text-gray-800">
          <div>
            <span className="font-semibold">Telephone :</span>{' '}
            <a href="tel:0615929399" className="text-red-600 hover:underline">
              061-592-9399
            </a>
          </div>
          <div>
            <span className="font-semibold">Email :</span>{' '}
            <a href="mailto:supachok119732@gmail.com" className="text-red-600 hover:underline">
              supachok119732@gmail.com
            </a>
          </div>
          <div>
            <span className="font-semibold">Location :</span>{' '}
             Führerbunker, Berlin
          </div>
        </div>

      </section>
    </div>
  )
}

export default About
