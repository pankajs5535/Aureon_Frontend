import React, { Component } from "react";

class State_Compo extends Component {

    state = {
        // name: "This is State Component using class",
        name: this.props.name
        //name=1
    }

    /*
    constructor(props) {
        super(props);
        this.state = {
            // name: "This is State Component using class",
            name:this.props.name 
            //name=1
        }
    }
    */

    //this is function
    ChangeName() {
        this.setState({
            // if you want to update/modified state you have to right like this !!!
            name: "Welcome to State Topics"
            //name:this.state.name + 1 //this can maintain the state

        })
    }


    PriviousName() {
        this.setState({
            name: "State Topics"
        })
    }


    render() {
        return (
            <>
                <h1 style={{ color: "blue" }}>Hello </h1>

                <h2>{this.state.name}</h2>  {/* State are muatable its changable  */}
                <input style={{ color: "darkorchid", fontSize: 16 }} type="button" value="Click Me" onClick={() => this.ChangeName()} />

                &nbsp;&nbsp;&nbsp;&nbsp;

                <input style={{ color: "darkorchid", fontSize: 16 }} type="button" value="Click Me" onClick={() => this.PriviousName()} />

            </>
        )
    }
}

export default State_Compo;