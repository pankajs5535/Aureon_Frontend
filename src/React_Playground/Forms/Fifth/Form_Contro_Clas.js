import React, { Component } from 'react'

export default class Form_Contro_Clas extends Component {

    constructor(props) {
        super(props)

        this.state = {
            name: 'pankaj',
            email: 'pankaj@gmail.com'
        }
    }

    handleChange = (e) => {
        const new_value = (e.target.name === "email") ? e.target.value.toLowerCase().substring(0, 20) : e.target.value;
        this.setState({
            [e.target.name]: new_value
        });
    }


    //4
    // handleChange = (e) => {
    //     console.log(e.target.value);
    //     console.log(e.target.name);
    //     const value = e.target.value
    //     const name = e.target.name
    //     const new_value = (name === "email") ? value.toLowerCase().substring(0, 20) : value;
    //     this.setState({
    //         [e.target.name]: e.target.value
    //     });
    // }


    //3
    // handleChange = (e) => {
    //     console.log(e.target.value);
    //     console.log(e.target.name);
    //     const value = e.target.value
    //     const name = e.target.name
    //     this.setState({
    //         [e.target.name]: e.target.value
    //     });
    // }

    //2
    // handleChange = (e) => {
    //     console.log(e.target.value);
    //     console.log(e.target.name);
    //     this.setState({
    //         [e.target.name]: e.target.value
    //     });
    // }


    //1
    // handleName = (e) => {
    //     this.setState({
    //         name:e.target.value
    //     });
    // }
    // handleEmail = (e) => {
    //     this.setState({
    //         email:e.target.value
    //     });
    // }

    render() {
        return (
            <div>
                <label htmlFor="">Enter Name: </label>
                <input type="text" name="name" value={this.state.name} onChange={this.handleChange} placeholder='Enter Your Name' />
                <br /><br />
                <label htmlFor="">Enter Email: </label>
                <input type="text" name="email" value={this.state.email} onChange={this.handleChange} placeholder='Enter Your Email' />
                <br /><br />
                <input type="submit" value="Submit" />
            </div>
        )
    }

}
