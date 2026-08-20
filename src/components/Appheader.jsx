import React from 'react'

// CheckSquare is an icon component from the lucide-react icon library.
import { CheckSquare } from 'lucide-react'

// Appheader displays the top header section of the task manager app.
const Appheader = () => {
  return (
    // Tailwind classes here control layout, spacing, and text styles.
    <header className='flex items-center justify-between mb-8'>
      {/* Left side of the header: icon plus app name. */}
      <div className='flex items-center gap-2'>
        <CheckSquare className='h-8 w-8 text-blue-500' />
        <h1 className='text-2xl font-bold'>TaskFlow</h1>
      </div>

      {/* Right side of the header: short description text. */}
      <p className='text-sm text-gray-500'>manage ur task with ease </p>
    </header>
  )
}

// Export Appheader so App.jsx can display it.
export default Appheader
