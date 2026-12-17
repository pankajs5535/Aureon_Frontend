import React from 'react'
import LogoutButton from "./LogoutButton";

function ConditionalRenderingFour() {

    const isLoggedIn = false;
    return (
        <div>
            <h1>Conditional Rendering - Fourth Example (&&)</h1>

            <h2>Welcome ..................</h2>

            {isLoggedIn && <LogoutButton />}
        </div>
    )
}

export default ConditionalRenderingFour