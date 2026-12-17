import React from 'react'
import PropTypes from "prop-types";

function EmployeeCard({ emp }) {
    return (
        <>
            <h3>name:{emp.name}</h3>
            <p>Role: {emp.role}</p>
            <p>Experience: {emp.experience} years</p>
            <p>Status: {emp.isActive ? "Active" : "Inactive"}</p>

            <h4>Skills</h4>
            <ul>
                {emp.skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                ))}
            </ul>
        </>
    )
}

 
/* PropTypes validation */

EmployeeCard.propTypes  = {
    emp: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        role: PropTypes.string.isRequired,
        experience: PropTypes.number.isRequired,
        isActive: PropTypes.bool,
        skills: PropTypes.arrayOf(PropTypes.string).isRequired

    }).isRequired
};


export default EmployeeCard