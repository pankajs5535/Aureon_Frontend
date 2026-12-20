import React from 'react';

function WarehouseLocationList() {
    const locations = [
        { id: 'A-01', zone: 'A', capacity: 1000, occupied: 720 },
        { id: 'B-02', zone: 'B', capacity: 800, occupied: 460 },
        { id: 'C-03', zone: 'C', capacity: 1200, occupied: 990 }
    ];

    return (
        <div>
            <h2>Warehouse Location Utilization</h2>
            <table>
                <thead>
                    <tr><th>Location</th><th>Zone</th><th>Capacity</th><th>Occupied</th></tr>
                </thead>
                <tbody>
                    {locations.map(location => (
                        <tr key={location.id}>
                            <td>{location.id}</td><td>{location.zone}</td>
                            <td>{location.capacity}</td><td>{location.occupied}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default WarehouseLocationList;
