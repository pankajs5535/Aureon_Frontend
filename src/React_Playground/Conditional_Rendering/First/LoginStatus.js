import React from "react";

function LoginStatus() {

    const isTrue = false

    if (isTrue)
        return <h2>✅ Welcome Pankaj</h2>;

    else
        return <h2> Login First</h2>;

}

export default LoginStatus;