
import React from 'react'

export default function CarItem({ car, editCar }) {

    return (
        <div className="car-item">

            <img
                src={car.imageUrl}
                alt={car.model}
            />

            <div className="car-info">

                <h3>{car.model}</h3>

                <p>Vendor: {car.vendor}</p>

                <p>Price: ${car.price}</p>

                <button onClick={() => editCar(car)}>
                    EDIT
                </button>

            </div>

        </div>
    )
}
