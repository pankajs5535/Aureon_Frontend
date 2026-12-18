import React from "react";

function HelloMsg_Props(props) {
    return (
        console.log(props),
        <>
        <h3>Name: {props.name}</h3>
        <h3>Date: {props.date}</h3>
 
        <h3>Name: {props.name}</h3>
        <h3>Date: {props.date}</h3>

        <h3>Name: {props.name}</h3>
        <h3>Date: {props.date}</h3>

        {/*Children Property*/}
        <h2 style={{color:'green'}}>{props.children}</h2> 
 
        </> 
    )
}

export default HelloMsg_Props;