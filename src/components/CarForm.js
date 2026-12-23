
import React from 'react'

export default function CarForm({
    model,
    vendor,
    price,
    imageUrl,
    setModel,
    setVendor,
    setPrice,
    setImageUrl,
    addCar,
    updateCar,
    editId
}) {

    return (
        <div className="car-form">

            <label>Model</label>
            <input
                value={model}
                onChange={(e) => setModel(e.target.value)}
            />

            <label>Vendor</label>
            <input
                value={vendor}
                onChange={(e) => setVendor(e.target.value)}
            />

            <label>Price</label>
            <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <label>Image URL</label>
            <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
            />

            <div className="form-buttons">

                <button onClick={addCar}>
                    ADD
                </button>

                <button
                    onClick={updateCar}
                    disabled={editId === null}
                >
                    UPDATE
                </button>

            </div>

        </div>
    )
}
