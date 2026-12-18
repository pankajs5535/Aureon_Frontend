// import React, { Component } from 'react'


import React from 'react'

export default function Pass_Method_Child(props) {
    return (
        <div>
            <button onClick={() => props.callMethod("Panakj_Fun", "Suryawasnhi_Fun")}>callMethod</button>
        </div>
    )
}








// export default class Pass_Method_Child extends Component {
//   render() {
//     return (
//       <div>
//         {/* <button onClick={this.props.callMethod}>callMethod</button> */}

//         <button onClick={()=>this.props.callMethod("Panakj","Suryawasnhi")}>callMethod</button>
//       </div>
//     )
//   }
// }
