import React from "react";

function Person(props) {
    return (
        <>
            <h2>This is Person Component</h2>

            <h3>{props.name} is live here.....</h3>

        </>
    )
}

export default Person