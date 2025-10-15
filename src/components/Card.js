import React, { useState, useEffect, useRef, isValidElement } from 'react'
import { useDispatchCart, useCart } from './ContextReducer';
export default function Card(props) {

    let dispatch = useDispatchCart();
    const data = useCart();
    let options = props.options; // options is an array with key as size and value as price
    let priceOptions = Object.keys(options); // we store keys(size) in an array of strings priceOptions
    const [qty, setQty] = useState(1); //default values
    const [size, setSize] = useState("");

    const handleAddToCart = async () => {
        let index = -1
        for (let i = 0; i < data.length; i++) {
            if (data[i].id === props.foodItem._id && data[i].size === size) {
                index = i;
                break;
            }
        }
        if (index === -1) {
            await dispatch({ type: "ADD", id: props.foodItem._id, name: props.foodItem.name, price: finalPrice, qty: qty, size: size, img: props.img });
        }
        else {
            console.log(qty);
            await dispatch({ type: "UPDATE", id: props.foodItem._id, name: props.foodItem.name, size: size, index: index, qty: qty, price: finalPrice, img: props.img });
        }
    }
    const priceRef = useRef();
    let finalPrice = qty * parseInt(options[size]);
    useEffect(() => {
        setSize(priceRef.current.value);
    }, [])
    return (
        <div>
            <div>
                <div className="card mt-3" style={{ "width": "18rem", "maxHeight": "360px" }}>
                    <img src={props.foodItem.img} className="card-img-top" style={{ height: "180px", objectFit: "fill" }} alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">{props.foodItem.name}</h5>
                        <div className='container w-100 p-0'>
                            {/* select quantity */}
                            <select className='m-2 h-100 bg-success rounded' onChange={(e) => setQty(e.target.value)}>
                                {Array.from(Array(6), (e, i) => {
                                    return (
                                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                                    )
                                })}
                            </select>
                            {/* // select size */}
                            <select className='m-2 h-100 bg-success rounded' ref={priceRef} onChange={(e) => setSize(e.target.value)}>
                                {
                                    priceOptions.map((quantity) => {
                                        return <option key={quantity} value={quantity}>{quantity}</option>
                                    })
                                }
                            </select>
                            <div className='d-inline h-100 fs-5'>
                                ₹{finalPrice}/-
                            </div>
                        </div>
                        <hr />
                        <button className={'btn btn-success justify-center ms-2 fs-10 text-white'} onClick={handleAddToCart}>Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    )
}