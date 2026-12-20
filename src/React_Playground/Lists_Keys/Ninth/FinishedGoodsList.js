import React from 'react';

function FinishedGoodsList() {
    const finishedGoods = [
        { id: 'FG-501', sku: 'SKU-A', cartons: 240, status: 'Ready' },
        { id: 'FG-502', sku: 'SKU-B', cartons: 180, status: 'Quality Check' },
        { id: 'FG-503', sku: 'SKU-C', cartons: 310, status: 'Ready' }
    ];

    return (
        <div>
            <h2>Finished Goods Dispatch List</h2>
            {finishedGoods.map(goods => (
                <div key={goods.id}>
                    {goods.id} | {goods.sku} | {goods.cartons} cartons | {goods.status}
                </div>
            ))}
        </div>
    );
}

export default FinishedGoodsList;
