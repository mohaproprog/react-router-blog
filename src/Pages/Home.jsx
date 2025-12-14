import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome</h1>
          <p className="text-xl mb-6">
            Write posts. Read ideas. Stay inspired.
          </p>
          <button onClick={()=> navigate("createPosts")} className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow">
            Get Started
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-4xl mb-3">✍️</div>
            <h3 className="font-semibold text-lg">Write Posts</h3>
            <p className="text-sm text-gray-600">
              Create posts quickly and easily.
            </p>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-4xl mb-3">📖</div>
            <h3 className="font-semibold text-lg">Read Posts</h3>
            <p className="text-sm text-gray-600">
              Browse and read published posts.
            </p>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-semibold text-lg">Simple & Fast</h3>
            <p className="text-sm text-gray-600">
              No community, no distractions.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
