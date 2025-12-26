import React, { useState } from "react";

import poert1 from "../assets/poert1.png";
import port2 from "../assets/port2.png";
import port3 from "../assets/port3.png";

export default function Portfolio() {
    const images = [poert1, port2, port3, poert1, port2, port3];
    const [selectedImg, setSelectedImg] = useState(null);

    return (
        <>
            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-4 text-center">

                    <h2 className="font-bold text-3xl mb-4">PORTFOLIO COMPONENT</h2>

                    <div className="flex items-center justify-center mb-5">
                        <div className="w-24 h-1 bg-gray-800"></div>
                        <span className="mx-3 text-3xl text-gray-800">★</span>
                        <div className="w-24 h-1 bg-gray-800"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {images.map((img, index) => (
                            <div key={index} className="relative rounded-xl overflow-hidden cursor-pointer"
                                onClick={() => setSelectedImg(img)}>

                                <img src={img} alt="portfolio" className="w-full block" />

                                <div className="absolute inset-0 bg-teal-500/90 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-400">

                                    <div className="relative w-30 h-30">
                                        <span className="absolute w-full h-5 top-1/2 left-0 -translate-y-1/2 bg-gray-200 rounded-lg"></span>
                                        <span className="absolute h-full w-5 left-1/2 top-0 -translate-x-1/2 bg-gray-200 rounded-lg"></span>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {selectedImg && (
                <div
                    className="fixed inset-0 bg-gray-900/90 flex items-center justify-center z-50"
                    onClick={() => setSelectedImg(null)}
                >
                    <img src={selectedImg} alt="modal" className="max-w-3/4 max-h-3/4 rounded-xl bg-black" />
                </div>
            )}
        </>
    );
}
