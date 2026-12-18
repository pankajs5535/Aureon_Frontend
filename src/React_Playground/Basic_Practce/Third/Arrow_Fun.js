// import React from "react";
import React from "react";


{/*
function ArrowFunction() {
    return (
        <>
            <h1>THis is My FIrst Arrow function</h1>
        </>
    ) 
}
 
*/}


const ArrowFunction = (props) => {
    return (
        <>
            <h1>This is My First Arrow function</h1>
            <h2> Name : {props.name} | Age : {props.age}</h2>
        </>
    );
}
export default ArrowFunction;