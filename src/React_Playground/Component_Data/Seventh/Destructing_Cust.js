//import React from "react";
import React, { Component } from "react";


/*
function Destructing_Cust({ name, age }) {
    return (
        <div id="Destructing Customer function" style={{ backgroundColor: "lightcoral", color: "DarkWhite" }}>
            <h3>Name:{name} Age:{age}</h3>
        </div>
    )
}
*/



/*
function Destructing_Cust(props){
   const{name,age}=props;
   return(
       <div>
           <h3>{name}</h3>
           <h3>{age}</h3>
       </div>
   )
}
*/


/*
class Customer_Destructing extends Component {
    render() {
        const { name, age } = this.props
        return (
            <div>
                <h3>{name}</h3>
                <h3>{age}</h3>
            </div>

        )
    }
}
*/

class Customer_Destructing extends Component {
    constructor() {
        super()
        this.state = {
            name: "Pankaj Suryawanshi",
            age: 40
        }
    }

    render() {
        const { name, age } = this.state
        return (
            <div style={{ backgroundColor: "lightgray" }}>
                <h3>{name}</h3>  
                <h3>{age}</h3>
            </div>
        )
    }
}



//export default Destructing_Cust;
export default Customer_Destructing;