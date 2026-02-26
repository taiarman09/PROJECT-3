import React, { useEffect, useState } from 'react'

function Product() {

    const [value, setvalue] = useState([])
    const [page, setpage] = useState(1)
    const [product, setproduct] = useState([])

    function showData() {
        fetch(`http://localhost:3000/product?_page=${page}&_limit=4`)
            .then((res) => res.json())
            .then((data) => setproduct(data))
            .catch((err) => console.log(err))
    }

    useEffect(() => {
        showData()
    }, [page])

    return (
        <div className='min-h-[84vh] w-full flex flex-col justify-center items-center gap-16  pt-10 pb-10'>

            {/* Product Cards */}
            <div className='flex justify-center items-center gap-10 flex-wrap'>

                {
                    product.map((el) => {
                        return (

                            <div className='w-[250px] h-[370px] bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 hover:scale-105 cursor-pointer group relative'>

                                {/* Glow Effect */}
                                <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500'></div>

                                {/* Image */}
                                <div className='h-[60%] w-full overflow-hidden'>
                                    <img
                                        className='h-full w-full object-fill transition-all duration-700 group-hover:scale-110 group-hover:rotate-1'
                                        src={el.img}
                                        alt=""
                                    />
                                </div>

                                {/* Content */}
                                <div className='p-4 flex flex-col gap-2'>

                                    <h1 className='font-bold text-lg text-gray-700 group-hover:text-black transition-all duration-300'>
                                        {el.title || "Product"}
                                    </h1>

                                    <p className='text-gray-500 text-sm group-hover:text-gray-700 transition-all duration-300'>
                                        ₹{el.price || "999"}
                                    </p>

                                    <button className='mt-2 bg-gradient-to-r from-black to-gray-700 text-white py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg'>
                                        View Details
                                    </button>

                                </div>

                            </div>

                        )
                    })
                }

            </div>


            {/* Pagination */}
            <div className='flex items-center gap-6 bg-white px-8 py-4 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300'>

                {/* Prev Button */}
                <div>
                    <button
                        onClick={() => setpage(page - 1)}
                        disabled={page === 1}
                        className='px-6 py-2 rounded-lg bg-gradient-to-r from-gray-200 to-gray-300 hover:from-black hover:to-gray-800 hover:text-white transition-all duration-300 shadow hover:shadow-lg active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed'>
                        ← Prev
                    </button>
                </div>

                {/* Page Numbers */}
                <div className='flex gap-3'>

                    <button
                        onClick={() => setpage(page)}
                        className='border border-gray-300 w-[45px] h-[45px] rounded-xl font-semibold bg-black text-white shadow hover:shadow-lg hover:scale-110 transition-all duration-300'>
                        {page}
                    </button>

                    <button
                        onClick={() => setpage(page + 1)}
                        className='border border-gray-300 w-[45px] h-[45px] rounded-xl font-semibold bg-white hover:bg-black hover:text-white shadow hover:shadow-lg hover:scale-110 transition-all duration-300'>
                        {page + 1}
                    </button>

                    <button
                        onClick={() => setpage(page + 2)}
                        className='border border-gray-300 w-[45px] h-[45px] rounded-xl font-semibold bg-white hover:bg-black hover:text-white shadow hover:shadow-lg hover:scale-110 transition-all duration-300'>
                        {page + 2}
                    </button>

                </div>

                {/* Next Button */}
                <div>
                    <button
                        onClick={() => setpage(page + 1)}
                        className='px-6 py-2 rounded-lg bg-gradient-to-r from-gray-200 to-gray-300 hover:from-black hover:to-gray-800 hover:text-white transition-all duration-300 shadow hover:shadow-lg active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed'>
                        Next →
                    </button>
                </div>

            </div>

        </div>
    )
}

export default Product