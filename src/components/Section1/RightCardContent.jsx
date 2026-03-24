import React from 'react'

const RightCardContent = (props) => {
  return (
     <div className='absolute top-0 left-0 h-full w-full  flex flex-col justify-between p-8'>
            <h2 className='bg-white rounded-full h-14 w-14 flex justify-center items-center text-2xl font-bold'>{props.id +1}
            </h2>
            <div>
                <p className='text-lg leading-relaxed mb-14 text-white '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam rerum odit optio!</p>
                <div className='flex justify-between'>
                    <button style={{backgroundColor:props.color}} className=' text-white  px-7 py-3 rounded-full font-medium '>{props.tag}</button>
                    <button style={{backgroundColor:props.color}} className=' text-white  px-7 py-3 rounded-full font-medium'><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent