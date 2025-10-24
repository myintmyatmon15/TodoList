import React,{useState} from 'react'

const Form = ({submitTask}) => {
  const [userTask, setUserTask] = useState('')

  const formSubmitHandling=(userTask) => {
    submitTask(userTask)
    setUserTask('')
  }

  return (
    <div>
      <h3 className='mb-4 mt-4'>React Todo List Project</h3>

      <div className="row" >
        <div className="col-9">
          <input value={userTask} onChange={e=>setUserTask(e.target.value)} type="text" className='form-control' placeholder='Enter Tasks' />
        </div>
        <div className="col-1">
          <button type='button' onClick={()=>formSubmitHandling(userTask)} className='btn btn-primary'>Add</button>
        </div>
      </div>
    </div>
  )
}

export default Form