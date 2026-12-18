import React from "react";

// Another way to export function
// export function App_Homef() {
function App_Homef() {
    return (
        <>
            <h2 style={{ color: "blue" }}> Default vs Named Export</h2>

            {/* If you want to call other functiuon here*/}
            <App_Homes />
        </>
    )
}

// Another way to export function
export function App_Homes() {
    return (
        <>
            <h2 style={{ color: "green" }}> Default vs Named Export</h2>
        </>
    )
}


//export { App_Homef, App_Homes }
export { App_Homef };
export default App_Homes;