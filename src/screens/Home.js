import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Card from '../components/Card'


function Home() {
    const [search, setSeatch] = useState('');
    const [foodCat, setFoodCat] = useState([]);
    const [foodItem, setFoodItem] = useState([]);

    const loadData = async () => {
        let response = await fetch("http://localhost:5000/api/foodData", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });
        response = await response.json();
        setFoodItem(response[0]);
        setFoodCat(response[1]);
        console.log(response[0], response[1]);
    }

    useEffect(() => {
        loadData();
    }, []);

    return (
        <>
            <div> <Navbar /> </div>
            <div>
                <div id="carouselExampleFade" className="carousel slide carousel-fade" style={{ objectFit: "contain !important" }}>
                    <div className="carousel-inner" id="carousel">
                        <div className="carousel-caption" style={{ zIndex: "10" }}>
                            <div className="d-flex justify-content-center">
                                <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={search} onChange={(e) => { setSeatch(e.target.value) }} />
                            </div>
                        </div>
                        <div className="carousel-item active">
                            <img src="/dosa.jpg" className="d-block w-100" alt="..." style={{ filter: "brightness(35%)" }} />
                        </div>
                        <div className="carousel-item">
                            <img src="/burger.png" className="d-block w-100" alt="..." style={{ filter: "brightness(35%)" }} />
                        </div>
                        <div className="carousel-item">
                            <img src="./cake.jpeg" className="d-block w-100" alt="..." style={{ filter: "brightness(35%)" }} />
                        </div>
                        <div className="carousel-item">
                            <img src="./pizza.jpeg" className="d-block w-100" alt="..." style={{ filter: "brightness(35%)" }} />
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
            <div className='container'>
                {
                    (foodCat.length > 0)
                        ?
                        foodCat.map((data) => {
                            return (
                                <>
                                    <div key={data.id} className='fs-3 m-3 container'>{data.CategoryName}</div>
                                    <hr />
                                    <div className='row row-cols-auto'>
                                        {
                                            (foodItem.length > 0) ?
                                                foodItem.map((item) => {
                                                    if ((data.CategoryName === item.CategoryName) && (item.name.toLowerCase().includes(search.toLowerCase()))) return <div key={item._id} className='col'>
                                                        <Card foodItem={item}
                                                            options={item.options[0]} />
                                                    </div>
                                                })
                                                : <div>No data</div>
                                        }
                                    </div>
                                </>
                            )
                        })
                        : (
                            <div> No Data Found </div>
                        )
                }
            </div>
            <div> <Footer /> </div>
        </>
    )
}

export default Home;