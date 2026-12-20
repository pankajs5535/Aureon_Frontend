import React, { useState } from 'react'

function Form_Contro_Mul_Chk() {
    const [fruitsArray, setFruitsArray] = useState([]);// we can store empty array

    const handleChange = (e) => {
        // e.target.value; means on which checkbox you can check that store on value
        // Means Values of banana store in value 
        const value = e.target.value; 
         // e.target.checked means on which checkbox you can check  then check variable true
        // Means Values of banana store in value 

        const checked = e.target.checked;

        console.log(value, checked); // Apple true/false
        if (checked) {
            setFruitsArray([
                ...fruitsArray, value  // value assign in fruiutarray ifrst its empty
            ])
        }
        else {
            setFruitsArray(fruitsArray.filter( (e) => console.log('e =>' + e, 'Value => ' + value) ));
            setFruitsArray(fruitsArray.filter((e) => (e !== value)));

        }
    }
 

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(fruitsArray);
    }

 

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="">Select Fruits: &nbsp;</label>

                <input type="checkbox" name="fruits" value="Apple" onChange={handleChange} />
                <label htmlFor="">&nbsp; Apple </label>
                &nbsp;

                <input type="checkbox" name="fruits" value="Mango" onChange={handleChange} />
                <label htmlFor="">&nbsp; Mango </label>
                &nbsp;

                <input type="checkbox" name="fruits" value="Banana" onChange={handleChange} />
                <label htmlFor="">&nbsp; Banana </label>
                &nbsp;
                <input type="checkbox" name="fruits" value="Grapes" onChange={handleChange} />
                <label htmlFor="">&nbsp; Grapes </label>
                <br /><br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    )
}

export default Form_Contro_Mul_Chk
