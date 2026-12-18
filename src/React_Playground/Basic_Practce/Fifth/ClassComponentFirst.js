import React from "react";
import Bank, { Banker } from "./Class_Component";

const ClassComponentFirst = () => {
    return (
        <>
            <Bank />
            <Banker name="Pankaj" age={25} />
        </>
    );
};

export default ClassComponentFirst;
