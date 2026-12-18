import React, { Component } from "react";

class Constructor_Class extends Component {
    constructor(props) {
        super(props);
        console.log("Constructor from Student");
    }

    render() {
        return (
            <>
                <h2>Hello World</h2>
                <h2>{this.props.name}</h2>

            </>
        )
    }

}

export default Constructor_Class;