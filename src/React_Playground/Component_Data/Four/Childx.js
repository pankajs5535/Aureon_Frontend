import React from "react";
import GrandChild from "./GrandChild "
function Childx(prop) {
    return (
        <>
            <GrandChild Name={prop.name} Qualification={prop.Qualification} Age={prop.Age} />
        </>
    );
}

export default Childx;