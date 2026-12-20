import React from 'react'
import { useState } from 'react'

function Form_Contro_Fun() {

    const [data, setData] = useState({
        name: "",
        email: ""
    })

    const handleChange = (e) => {
        // const name = e.target.name;
        // const value = e.target.value;
        const { name, value } = e.target;
        // as it is calues can be store in new_value if it in lowercase
        const new_value = (name === "email") ? value.toLowerCase().replace("#", "@") : value;
        console.log(e.target);
        setData((prev) => {
            return {
                ...prev, [name]: new_value
            }
        });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(data);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="">Enter Name: </label>
                <input type="text" value={data.name} onChange={handleChange} name='name' placeholder='Enter Your Name' />
                <br /><br />
                <label htmlFor="">Enter Email: </label>
                <input type="text" value={data.email} onChange={handleChange} name='email' placeholder='Enter Your Email' />
                <br /><br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    )
}

export default Form_Contro_Fun
