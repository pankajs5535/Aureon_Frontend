import React from 'react'

function EventHandlingFirst() {

  function HelloWord() {
    alert("Hey !!!! This is Fisrt Button Events.......")
  }

  return (
    <>
      <div>Event_Handling First</div>

      <button onClick={HelloWord}>CLick Me</button>
    </>
  )
}

export default EventHandlingFirst