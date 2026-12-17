import React from "react";

function GrandChild(prop) {
    return (
        <>
            <h3>GrandChild Component</h3>
            <h3>Name {prop.Name}</h3>
            <h3>Name {prop.Qualification}</h3>
            <h3>Name {prop.Age}</h3>
        </>
    );
}
export default GrandChild;