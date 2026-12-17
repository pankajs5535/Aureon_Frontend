import React from 'react'

function ProductList() {
    const Plist = [
        { id: 101, name: "LED Bulb", price: 120 },
        { id: 102, name: "Copper Wire", price: 450 },
        { id: 103, name: "Switch Board", price: 350 },
        { id: 104, name: "PVC Pipe", price: 180 }
    ];

    return (
        <>
            <div>ProductList</div>
            <table>
                <thead>
                    <tr>
                        <th>Product Id</th>
                        <th>Product Name</th>
                        <th>Price</th>
                    </tr>
                </thead>
                 <tbody>
                     {
                        Plist.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>₹ {item.price}</td>
                            </tr>
                        ))}
                 </tbody>
                </table>   
        </>
    )
}

export default ProductList