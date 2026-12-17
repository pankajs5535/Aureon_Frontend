import React from "react";

function HelloMessage(prop) {
    return (
        <>
            <h2>Hello....{prop.name}</h2>
            <h2>Hello....{prop.age}</h2>
        </>
    );
}
export default HelloMessage;

//  Data is Sender by and HelloList and receive by HelloMesssage