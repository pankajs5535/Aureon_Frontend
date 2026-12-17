// 1 1 → 2 → 3 → 4 → 11 → 12–17
import React, { useState } from "react";

// 2
function SupplierForm() {

    // 3
    const [formData, setFormData] = useState({
        supplierName: "",
        email: "",
        phone: "",
        country: "",
        isActive: false
    });

    // 4
    const [errors, setErrors] = useState({});

    // 5 - Runs when user changes an input
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    // 6 - Runs when user enters a field
    const handleFocus = (e) => {
        console.log(`${e.target.name} focused`);
    };

    // 7 - Runs when user leaves a field
    const handleBlur = (e) => {
        const { name, value } = e.target;

        if (!value.trim() && name !== "isActive") {
            setErrors((prev) => ({ ...prev, [name]: `${name} is required` }));
        } else {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    // 8 - Runs when user presses a keyboard key
    const handleKeyDown = (e) => {
        if (e.key === "Escape") handleReset();
        if (e.key === "Enter") console.log("Enter pressed");
    };

    // 9 - Runs when form is submitted
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted");
        console.log(formData);
    };

    // 10 - Runs when Reset is clicked
    const handleReset = () => {
        setFormData({
            supplierName: "",
            email: "",
            phone: "",
            country: "",
            isActive: false
        });

        setErrors({});
    };

    // 11 - React displays the form
    return (
        <form onSubmit={handleSubmit}>
            <h2>Supplier Form</h2>

            {/* 12 - Supplier Name */}
            <div>
                <label>Supplier Name</label>
                <input type="text" name="supplierName" value={formData.supplierName} onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} onKeyDown={handleKeyDown} />
                {errors.supplierName && <span>{errors.supplierName}</span>}
            </div>

            {/* 13 - Email */}
            <div>
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} onKeyDown={handleKeyDown} />
                {errors.email && <span>{errors.email}</span>}
            </div>

            {/* 14 - Phone */}
            <div>
                <label>Phone</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} onKeyDown={handleKeyDown} />
                {errors.phone && <span>{errors.phone}</span>}
            </div>

            {/* 15 - Country */}
            <div>
                <label>Country</label>
                <select name="country" value={formData.country} onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur}>
                    <option value="">Select Country</option>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                </select>
                {errors.country && <span>{errors.country}</span>}
            </div>

            {/* 16 - Active checkbox */}
            <div>
                <label>
                    <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} />
                    Active
                </label>
            </div>

            {/* 17 - Buttons */}
            <button type="submit" onClick={() => console.log("Save clicked")}>Save</button>
            <button type="button" onClick={handleReset}>Reset</button>
        </form>
    );
}

// 18
export default SupplierForm;