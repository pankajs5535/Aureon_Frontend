import React, { Component } from "react";
//import React, { Component } from "react";

/*
function Function_ClickFun() {
    function HelloFunction()
    {
        alert("Hello")
    } 

    return (
        <div>
            <input type="button" value="Click Me" onClick={HelloFunction}/>
        </div>
    )
}
*/


/*
export default class Function_ClickFun extends Component {
    
    // inside class we have to write direct function name 
    HelloFunction() {
         alert("Welcome to Class Component..")
    }
    render() {
        return (
            <input type="button" value="Click Here" onClick={this.HelloFunction} />
        )
    }

}


*/



/*
export default function Function_ClickFun(props) {

   const HelloFunction = (name) => {
    alert("Hello " + name);
   }

  return (
    <div>
      <input type="button" value="Click" onClick={ () => HelloFunction(props.name) } />
    </div>
  )
}

*/


export default class ClickFunction extends Component {
    render() {
        const HelloFunction = (name) => {
            alert("Hello " + name);
        }
        return (
            <div>
                <input type="button" value="Click Me !!" onClick={()=>HelloFunction(this.props.name)}/>
            </div>
            
        )
    }
}





//export default Function_ClickFun;