import React, { useState } from 'react'


//Contolled Function
function Form_Contro() {
    const [name, setName] = useState(" ")

    const handleSubmission = (e) => {
        e.preventDefault()
        // console.log(e)
        // console.log(e.target)
        //console.log(e.target[0])
        console.log(e.target[0].value)
        alert(e.target[0].value)
 
    }


    return (
        <div>
            <form onSubmit={handleSubmission}>
                <label>Enter Name</label>

                {/* // e contains all parameter values from textbox */}
                {/* e is nothing but event */}
                {/* <input type='text' value={name} onChange={(e) => setName(e.target.value.toLowerCase())}></input> */}
                {/* <input type='text' value={name} onChange={(e) => setName(e.target.value.toUpperCase())}></input> */}
                {/* <input type='text' value={name} onChange={(e) => setName(e.target.value.toUpperCase().substring(0, 10))}></input> */}
                <input type='text' value={name} onChange={(e) => setName(e.target.value.toUpperCase().substring(0, 10).replace('&', '-'))}></input>



                <input type="submit" value="Submit" />


            </form>

        </div>
    )
}

export default Form_Contro
