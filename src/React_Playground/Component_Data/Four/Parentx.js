import React from "react";
import Childx from "./Childx"
function Parentx() {
    let name = "Pankaj";
    let Qualification = "B.E Comp";
    const Age = 47

    return (
        <>
            <Childx name={name} Qualification={Qualification} Age={Age} />
        </>
    );
}

export default Parentx;