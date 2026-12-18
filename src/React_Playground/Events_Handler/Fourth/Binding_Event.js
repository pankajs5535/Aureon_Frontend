import React, { Component } from "react";


/*

export default class Binding_Event extends Component {
    constructor() {
        super();
        // to handle every Event you have to write below line
        this.HandleEvent = this.HandleEvent.bind(this);
        this.state = {
            name: "Pankaj Suryawanshi"
        }
    }

    // You have tio bind OnClick with HandleEvent

    HandleEvent() {

        //console.log("Hello", this)

        this.setState({
            name: "Pankaj Suryawanshi Full Stack Developer"
        })

    }

    render() {
        return (
            <div>
                <h3 style={{ color: "Green" }}>{this.state.name}</h3>
                <button type="button" onClick={this.HandleEvent}>CLick Me</button>
            </div>
        )
    }

}

*/


export default class Binding_Event extends Component {
    constructor() {
        super();
        // to handle every Event you have to write below line
        //this.HandleEvent = this.HandleEvent.bind(this);
        this.state = {
            name: "Pankaj Suryawanshi"
        }
    }

    // You have tio bind OnClick with HandleEvent

    HandleEvent() {
        //console.log("Hello", this)

        this.setState({
            name: "Full Stack Developer"
        })

    }


    // HandleEvent=()=> { 
    //     //console.log("Hello", this)

    //     this.setState({
    //         name: "Pankaj Suryawanshi Full Stack Developer"
    //     })

    // }

    render() {
        return (
            <div>
                <h3 style={{ color: "Green" }}>{this.state.name}</h3>
                {/* // Using this below Code you can HandleEvent without calling in Constructor
                // but using this type "Every time on button click its bind so Binding in 
                // Constructor its Great way  */}
                {/* <button type="button" onClick={this.HandleEvent.bind(this)}>CLick Me</button> */}

                {/* <button type="button" onClick={this.HandleEvent}>CLick Me</button> */}

                {/* <button type="button" onClick={this.HandleEvent}>CLick Me</button> */}
                
                <button type="button" onClick={() => this.HandleEvent()}>CLick Me</button>


            </div>
        )
    }

}

