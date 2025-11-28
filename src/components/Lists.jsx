import React from 'react'

const Lists = () => {
  return (
    <div className=''>
      <h1 className='text-center text-6xl my-5'>Todo List </h1>
  <div className='flex justify-center'>
      <div className='w-[330px]  flex flex-col gap-5 item-center '>
        <input type="text" placeholder='Enter your  todo...' className='px-4 py-2 rounded-sm bg-gray-200 ' onChange={(e)=>setTitle(e.target.value)} />
        <button className='px-5 py-2 rounded-sm bg-red-500 text-white cursor-pointer' onClick={handleSubmit}>Add Todo</button>
      </div>
  </div>

  {/* New Addede Todod List */}

  <div  className='flex justify-center'>
    {
      todo.map((data,index)=>(
      <div className='w-[380px] flex justify-between items-center bg-blue-200 px-5 py-3 rounded-sm my-4'>
      <p>{data}</p>
      <span>X</span>
    </div>
      ))
    }
  </div>




    </div>
  )
}

export default Lists
