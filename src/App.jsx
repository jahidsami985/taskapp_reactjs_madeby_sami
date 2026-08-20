import React from 'react'

// Import the smaller components that App will show on the page.
import Appheader from './components/Appheader'
import Taskform from './components/taskform'

// App is the main component of this project.
// It controls the overall page layout by placing child components together.
const App = () => {

  const [tasks, setState] = React.useState([])

  const hanndleAddTask = (newTask) => {
    const updatedTasks = [...tasks, newTask]
    setState(updatedTasks)  
    localStorage.setItem('tasks', JSON.stringify(updatedTasks)) 

  }
  return (
    <div className='min-h-screen bg-gray-100 p-8'>
      {/* Shows the title/logo area at the top of the app. */}
      <Appheader /> 

      {/* Shows the form where users can enter a new task. */}
      <Taskform  onAddTask={hanndleAddTask}/> 
    </div>
  )
}

// Export App so main.jsx can import and render it in the browser.
export default App
