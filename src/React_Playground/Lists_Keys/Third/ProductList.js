function ProductList() {

    const products = [
        { id: 101, name: "LED Bulb", price: 120 },
        { id: 102, name: "Copper Wire", price: 450 },
        { id: 103, name: "Switch Board", price: 350 },
        { id: 104, name: "PVC Pipe", price: 180 }
    ];

    return (
        <div>

            <h2>Product List</h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>Product Id</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {products.map((product) => (

                        <tr key={product.id}>

                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>₹ {product.price}</td>

                            <td>
                                <button>Edit</button>
                                <button>Detail</button>
                                <button>Delete</button>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default ProductList;