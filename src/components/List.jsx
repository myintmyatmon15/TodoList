import React from 'react'
import Cart_list from './Cart_list'

const List = ({tasks,deleteTask,updateTask}) => {
  return (
    
      <div>
        <ol className='list-group'>
          <Cart_list tasks={tasks} deleteTask={deleteTask} updateTask={updateTask}/>
          
        </ol>
          
      </div>
  )
}

export default List