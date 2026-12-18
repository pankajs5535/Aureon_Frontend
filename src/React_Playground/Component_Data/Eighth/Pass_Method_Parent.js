import React, { Component } from 'react'
import Pass_Method_Child from './Pass_Method_Child'

export default class Pass_Method_Parent extends Component {

    ParentMethod = (childName, surname) => {
        //alert("Hello From Parent.........." + Child_name + "" + Surname);

        alert(`Hello From Parent..........Name: ${childName} And Surname : ${surname}`)

    }

    render() {
        return (
            <div>
                {/* pass callMethod like we pass name to component in previous */}
                <Pass_Method_Child callMethod={this.ParentMethod} />
            </div>
        )
    }
}
