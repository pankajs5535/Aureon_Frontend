import React from 'react'

// in below s is destructring array
export default function List_Student({ s }) {
    return (
        <div>
            <h3>I am {s.name} and I am {s.age} Years Old</h3>
        </div>
    );
}