
import React, { useRef, useState } from 'react'
import CarForm from './components/CarForm'
import CarList from './components/CarList'
import './App.css'

export default function App() {

    const [cars, setCars] = useState([]);

    const [model, setModel] = useState("");
    const [vendor, setVendor] = useState("");
    const [price, setPrice] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    const [editId, setEditId] = useState(null);

    const next = useRef(1);

    // ADD CAR
    const addCar = () => {

        if (model.trim() !== "" &&
            vendor.trim() !== "" &&
            price.trim() !== "" &&
            imageUrl.trim() !== "") {

            setCars([
                ...cars,
                {
                    id: next.current,
                    model: model,
                    vendor: vendor,
                    price: Number(price),
                    imageUrl: imageUrl
                }
            ]);

            next.current += 1;

            clearForm();
        }
    }

    // CLEAR FORM
    const clearForm = () => {
        setModel("");
        setVendor("");
        setPrice("");
        setImageUrl("");
        setEditId(null);
    }

    // EDIT CAR
    const editCar = (car) => {

        setModel(car.model);
        setVendor(car.vendor);
        setPrice(String(car.price));
        setImageUrl(car.imageUrl);

        setEditId(car.id);
    }

    // UPDATE CAR
    const updateCar = () => {

        if (editId !== null) {

            setCars(cars.map(car =>
                car.id === editId
                    ? {
                        ...car,
                        model: model,
                        vendor: vendor,
                        price: Number(price),
                        imageUrl: imageUrl
                    }
                    : car
            ));

            clearForm();
        }
    }

    return (
        <div className="container">

            <CarList
                cars={cars}
                editCar={editCar}
            />

            <CarForm
                model={model}
                vendor={vendor}
                price={price}
                imageUrl={imageUrl}

                setModel={setModel}
                setVendor={setVendor}
                setPrice={setPrice}
                setImageUrl={setImageUrl}

                addCar={addCar}
                updateCar={updateCar}
                editId={editId}
            />

        </div>
    )
}
