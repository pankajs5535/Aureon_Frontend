import { number } from 'prop-types';
import React from 'react'
import List_Student from '../Fourth/List_Student';

export default function List_Students() {
    const students = ["Adi", "Kumar", "Prem", "Zoey"];
    const numbers = [2, 4, 6, 8];

    const result = numbers.map(numb => <h4>{numb = numb * 2}</h4>)

    const stud = [
        {
            id: 1,
            name: "Adi",
            age: 23
        },
        {
            id: 2,
            name: "Kumar",
            age: 25
        },
        {
            id: 3,
            name: "Prem",
            age: 27
        }
    ]


    return (
        <div>
            {/* {students.map(stud => <h3>{stud}</h3>)}

            {numbers.map(numb => <h4>{numb}</h4>)}

            {numbers.map(numb => <h4>{numb = numb + 1}</h4>)}

            {result} */}


            {/* {students.map(stud => <h3 style={{ display: 'inline' }}>{stud} </h3>)}
            {numbers.map(numb => <h4 style={{ display: 'inline' }}>{numb} </h4>)}
            {numbers.map(numb => <h4 style={{ display: 'inline' }}>{numb + 1}</h4>)}
            {result} */}

            {/* {stud.map(s => <h3>I am {s.name} and I am {s.age} Years Old  </h3>)} */}

            {stud.map(s => <List_Student s={s} />)}



        </div>
    )
}
