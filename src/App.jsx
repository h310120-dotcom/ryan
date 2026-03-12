import React from 'react'

function App() {
  return (
    <div className="min-h-screen bg-brutalWhite flex flex-col items-center justify-center p-8">
      <div className="bg-brutalYellow border-brutal border-4 p-8 shadow-brutal max-w-2xl">
        <h1 className="font-display text-6xl mb-4 text-brutalBlack uppercase">
          Welcome to My Portfolio
        </h1>
        <p className="text-xl font-bold mb-6 border-b-4 border-brutalBlack pb-2">
          Hello! I am a developer.
        </p>
        <div className="flex gap-4">
          <button className="bg-brutalPink border-brutal border-4 px-6 py-2 font-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all shadow-brutal">
            ABOUT ME
          </button>
          <button className="bg-brutalMint border-brutal border-4 px-6 py-2 font-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all shadow-brutal">
            PROJECTS
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
