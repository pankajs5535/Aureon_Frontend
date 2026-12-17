import React from 'react'
import EmployeeCard from "./EmployeeCard"

function EmployeeContainer() {

    const employee = {
        id: 123,
        name:123,
        role: "Backend-Frontend Developer",
        experience: 3,
        isActive: true,
        skills: ["React", "REST API", "Bootstrap"]
    }

    return (
        <div>
            <EmployeeCard emp={employee} />
        </div>
    );
}

export default EmployeeContainer