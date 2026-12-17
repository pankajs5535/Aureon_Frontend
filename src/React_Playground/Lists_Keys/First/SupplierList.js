import React from 'react'

function SupplierList() {

  const suppliers = [
    { id: 1, name: "ABC Pvt Ltd", city: "Pune" },
    { id: 2, name: "XYZ Industries", city: "Mumbai" },
    { id: 3, name: "Tech Metals", city: "Nashik" },
    { id: 4, name: "Shree Steel", city: "Nagpur" }
  ];

  return (

    <div>
      <h2>Supplier List</h2>

      <table>
        <thead>
          <th>Supplier Id</th>
          <th>Supplier Name</th>
          <th>City</th>
        </thead>
        <tbody>
          {suppliers.map((item) => (
            <tr>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.city}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>

  );
}

export default SupplierList