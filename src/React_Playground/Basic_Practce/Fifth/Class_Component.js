//import React from "react";
 
// If you are write this type you dont need to write React.Component 
import React, {Component } from "react";


//class Bank extends React.Component {
class Bank extends Component {

    render() {
        return (
            <>
                <h1 style={{ backgroundColor: "yellow" }}>This is Class Componenet</h1>
                <h1 style={{ backgroundColor: "green" }}>This is Class Componenet</h1>

            </>
        )
    }
}

// if you want ro export using name then in index.js you have to write in {Banker} bracket 
export const Banker = (props) => {
    return (
        <>

            <h1>This is My First Arrow function</h1>
            <h2> Name : {props.name} | Age : {props.age}</h2>

        </>
    );
}

export default Bank;