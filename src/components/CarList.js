
import React, { useState } from 'react'
import CarItem from './CarItem'

export default function CarList({ cars, editCar }) {

    const [sortBy, setSortBy] = useState("");

    // SORT CARS
    const sortedCars = [...cars];

    if (sortBy === "price") {
        sortedCars.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "name") {
        sortedCars.sort((a, b) =>
            a.model > b.model ? 1 : -1
        );
    }

    return (
        <div className="car-list">

            <h1>All Cars</h1>

            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
            >
                <option value="">Default</option>
                <option value="price">Higher To Lower</option>
                <option value="name">A-Z</option>
            </select>

            <div className="cars">

                {sortedCars.map((car) => (
                    <CarItem
                        key={car.id}
                        car={car}
                        editCar={editCar}
                    />
                ))}

            </div>

        </div>
    )
}
