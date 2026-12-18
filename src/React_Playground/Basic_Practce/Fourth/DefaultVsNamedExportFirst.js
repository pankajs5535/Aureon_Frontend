import React from "react";
import DefaultAppHomes, { App_Homef } from "./Default_Vs_Named_Export";

const DefaultVsNamedExportFirst = () => {
    return (
        <>
            <App_Homef />
            <DefaultAppHomes />
        </>
    );
};

export default DefaultVsNamedExportFirst;
