import React from 'react'

function LoginStatus() {

   const isLogginIn= true; 
  return (
    <div>
        {isLogginIn ? <h2> Welcome Here</h2> : <h2> Login First</h2>         }
    </div>
  );
}

export default LoginStatus