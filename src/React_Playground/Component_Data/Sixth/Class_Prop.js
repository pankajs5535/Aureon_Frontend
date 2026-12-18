import React,{Component} from "react";

class Class_Prop extends Component
{
    render(){
        return(
            <>
                <table border={2} style={{fontSize: 20}}>
                    <tr>
                        <td colSpan={3}>Class Component With Props</td>
                    </tr>
                    <tr>
                        <td>Name </td>
                        <td>{this.props.name}</td>   
                    </tr>
                    <tr>
                        <td>Age </td>
                        <td>{this.props.age}</td>
                    </tr>
                    <tr>
                        <td>Phone</td>
                        <td>{this.props.phone}</td>
                    </tr>
                </table>
            </>                
        )
    }
}

export default Class_Prop;