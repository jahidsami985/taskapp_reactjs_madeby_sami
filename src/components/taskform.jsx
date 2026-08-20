import React, { useState } from 'react'

// Taskform displays the task input form and remembers what the user types.
const Taskform = ({ onAddTask}) => {
  // title stores the text typed into the task title input.
  const [title, setTitle] = useState('');

  // category stores the selected task category from the dropdown.
  const [category, setCategory] = useState('personal');

  // priority stores the selected priority level from the dropdown.
  const [priority, setPriority] = useState('medium');

  // error stores a validation message when the user submits an invalid form.
  const [error, setError] = useState('');

  // This function runs when the user clicks the submit button.
  const handleSubmit = (e) => {
    // Stops the browser from refreshing the page after form submit.
    e.preventDefault();

    // Checks that the task title is not empty or only spaces.
    if (title.trim() === '') {
      setError('Task title is required');
      return;
    }

    // The form is valid here. Later, this is where task-saving logic can go.
    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      category: category,
      priority: priority,
      completed: false,
      createdAt: new Date().toISOString()
    };

    // Send the new task back up to App.jsx.
    onAddTask(newTask);

    // Reset the form after adding the task.
    setTitle('');
    setCategory('personal');
    setPriority('medium');
    setError('');
  };

  return (
    <div  className='max-w-md mx-auto p-4 bg-white shadow rounded'>
      <h2 className='text-xl font-bold mb-4'>Add ur tasks here</h2>
      <form onSubmit={handleSubmit} className='space-y-4'>
        {/* Task title field. Its value is controlled by the title state. */}
        <div>
          <label htmlFor="title" className='block mb-1'>Task title</label>
          <input
            type="text"
            name="title"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            className='w-full px-4 py-2 border border-gray-300 rounded'
          />

          {/* Shows the error message only when error has text inside it. */}
          {error && <p className='text-red-500 text-sm mt-1'>{error}</p>}
        </div>

        {/* Category dropdown. Changing it updates the category state. */}
        <div>
          <label htmlFor="category" className='block mb-1'>Task category</label>
          <select
            name="category"
            id="category"
            className='w-full px-4 py-2 border border-gray-300 rounded'
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="work">Work</option>
            <option value="personal">Personal</option>
          </select>
        </div>

        {/* Priority dropdown. Changing it updates the priority state. */}
        <div>
          <label htmlFor="priority" className='block mb-1'>Task priority</label>
          <select
            name="priority"
            id="priority"
            className='w-full px-4 py-2 border border-gray-300 rounded'
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Submitting the form calls handleSubmit above. */}
        <button type="submit" className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-medium rounded-2xl flex place-items-center justify center'>
          submit
        </button>
      </form>
    </div>
  )
}

// Export Taskform so App.jsx can display it.
export default Taskform
