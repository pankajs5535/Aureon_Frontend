import React from "react";

function Hello_Props_Table(props) {
    return (
        console.log(props),
        <>
            <table border="1" style={{ width: '50%', borderCollapse: 'collapse' ,marginTop:'3%'}}>
                <thead>
                    <tr>
                        <th colSpan={2}>Property Topics</th>
                    </tr>
                    <tr>
                        <th>Name</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{props.name}</td>
                        <td>{props.date}</td>
                    </tr>
                    <tr>
                        <td>{props.name}</td>
                        <td>{props.date}</td>
                    </tr>
                    <tr>
                        <td>{props.name}</td>
                        <td>{props.date}</td>
                    </tr>
                </tbody>
            </table>
            
            {/* Children Property */}
            <h2 style={{ color: 'green' }}>{props.children}</h2>
        </>
    );
}

export default Hello_Props_Table;
