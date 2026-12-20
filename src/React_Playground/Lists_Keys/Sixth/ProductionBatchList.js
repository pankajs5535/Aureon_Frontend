import React from 'react';

function ProductionBatchList() {
    const batches = [
        { id: 'B-101', product: 'Cigarette Pack A', line: 'Line 1', quantity: 12000 },
        { id: 'B-102', product: 'Cigarette Pack B', line: 'Line 2', quantity: 9500 },
        { id: 'B-103', product: 'Cigarette Pack C', line: 'Line 3', quantity: 15000 }
    ];

    return (
        <div>
            <h2>Production Batch List</h2>
            <ul>
                {batches.map(batch => (
                    <li key={batch.id}>
                        {batch.id} - {batch.product} | {batch.line} | {batch.quantity} packs
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ProductionBatchList;
