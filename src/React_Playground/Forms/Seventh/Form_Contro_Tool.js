import React, { useState } from 'react'

function Form_Contro_Tool() {

    const [name, setName] = useState("");
    const [textArea, setTextArea] = useState("");
    const [selectMenu, setSelectMenu] = useState("");
    const [checked, setChecked] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Name: ', e.target[0].value);
        console.log('Comments: ', e.target[1].value);
        console.log('Country: ', e.target[2].value);
        console.log('CheckBox: ', e.target[3].checked);
    }

    return (
        <div>
            <form style={{ marginLeft: 250, marginTop: 50 }} onSubmit={handleSubmit}>

                <label style={{ fontSize: 30, color: 'darkorchid' }}>Enter Information</label>
                <br /><br />
                <label>Enter Name</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <input type="text" value={name} name="" onChange={(e) => setName(e.target.value)} placeholder="Enter Name" />
                <br /><br />

                <label>Enter Address</label>&nbsp;&nbsp;&nbsp;&nbsp;
                <textarea value={textArea} name="" onChange={(e) => setTextArea(e.target.value)} cols={22} rows={6} placeholder="Enter Address"/> 
                <br /><br />

                <label>Select Country</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <select value={selectMenu} onChange={(e) => setSelectMenu(e.target.value)} placeholder="Select Country">
                    <option value="Select">Select Country</option>
                    <option value="Canada">Canada</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                    <option value="Brazil">Brazil</option>
                </select>
                <br /><br />

                <label>Yes I Agree The Terms</label>&nbsp;
                <input type="checkbox" value={"checked"} onChange={(e) => setChecked(e.target.value)}></input>
                <br /><br />

                <input type="submit" value="Submit" />
            </form>
        </div>
    )
}

export default Form_Contro_Tool
