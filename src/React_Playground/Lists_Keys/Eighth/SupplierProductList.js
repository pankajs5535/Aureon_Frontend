import React from 'react';

function SupplierProductList() {
    const supplierProducts = [
        { id: 1, supplier: 'ABC Pvt Ltd', product: 'Filter Rod', units: 800 },
        { id: 2, supplier: 'XYZ Industries', product: 'Packaging Paper', units: 1200 },
        { id: 3, supplier: 'Shree Materials', product: 'Carton Box', units: 650 }
    ];

    return (
        <div>
            <h2>Supplier-wise Material List</h2>
            <ul>
                {supplierProducts.map(item => (
                    <li key={item.id}>
                        {item.supplier}: {item.product} ({item.units} units)
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default SupplierProductList;
