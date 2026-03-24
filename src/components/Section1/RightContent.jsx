import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {

  console.log(props.users)
  return (
    <div id='right' className=' p-6 h-full w-2/3 flex shrink-0 gap-10 flex-nowrap rounded-4xl overflow-x-auto '>
   
   {props.users.map((ele,idx)=>{

    return <RightCard key={idx} id={idx} img={ele.img} tag={ele.tag} color={ele.color} />
   })}

    </div>
  )
}

export default RightContent