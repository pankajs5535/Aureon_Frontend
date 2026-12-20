import React from 'react';

function WarehouseStockList() {
    const stockItems = [
        { id: 201, name: 'Finished Goods A', location: 'Rack A1', quantity: 420 },
        { id: 202, name: 'Finished Goods B', location: 'Rack B2', quantity: 315 },
        { id: 203, name: 'Finished Goods C', location: 'Rack C3', quantity: 510 }
    ];

    return (
        <div>
            <h2>Warehouse Stock</h2>
            <table>
                <thead>
                    <tr><th>ID</th><th>Item</th><th>Location</th><th>Quantity</th></tr>
                </thead>
                <tbody>
                    {stockItems.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td><td>{item.name}</td><td>{item.location}</td><td>{item.quantity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default WarehouseStockList;
