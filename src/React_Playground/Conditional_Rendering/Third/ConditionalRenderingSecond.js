import React from 'react'
import AdminPannel from './AdminPannel';

function ConditionalRenderingSecond() {


    var isAdmin = true;

    if (isAdmin)

        return <AdminPannel />

    else
        return (
            <div>
               <h1> Welcome User....</h1>
            </div>
        )


};

export default ConditionalRenderingSecond