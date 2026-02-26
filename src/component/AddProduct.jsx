import React, { useState } from 'react'

function AddProduct() {

    const [title, settitle] = useState("")
    const [price, setprice] = useState("")
    const [img, setimg] = useState("")

    function handleSubmit(e) {
        e.preventDefault()

        const newProduct = {
            title: title,
            price: price,
            img: img
        }

        fetch("http://localhost:3000/product", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProduct)
        })
            .then(res => res.json())
            .then(data => {
                alert("Product Added Successfully ✅")
                settitle("")
                setprice("")
                setimg("")
            })
            .catch(err => console.log(err))
    }

    return (
        <div className='h-[84vh] flex justify-center items-center '>

            <form
                onSubmit={handleSubmit}
                className='bg-white p-8 rounded-xl shadow-xl flex flex-col gap-4 w-[350px]'
            >

                <h1 className='text-2xl font-bold text-center'>Add Product</h1>

                <input
                    type="text"
                    placeholder="Product Title"
                    value={title}
                    onChange={(e) => settitle(e.target.value)}
                    className='border p-2 rounded-lg outline-none focus:ring-2 focus:ring-black'
                    required
                />

                <input
                    type="number"
                    placeholder="Product Price"
                    value={price}
                    onChange={(e) => setprice(e.target.value)}
                    className='border p-2 rounded-lg outline-none focus:ring-2 focus:ring-black'
                    required
                />

                <input
                    type="text"
                    placeholder="Image URL"
                    value={img}
                    onChange={(e) => setimg(e.target.value)}
                    className='border p-2 rounded-lg outline-none focus:ring-2 focus:ring-black'
                    required
                />

                <button
                    type="submit"
                    className='bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition-all'>
                    Add Product
                </button>

            </form>

        </div>
    )
}

export default AddProduct