import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full w-80  rounded-4xl relative overflow-hidden shrink-0'>
        <img src={props.img} className='h-full w-full object-cover' alt="" />
        <RightCardContent key={props.key} id={props.id} tag={props.tag} color={props.color} />
       
    </div>
  )
}

export default RightCard