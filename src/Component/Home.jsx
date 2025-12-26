import React from "react";
import avataaars from "../assets/avataaars.svg";

export default function Home() {
    return (
        <section className="bg-[#1ABC9C] min-h-screen flex items-center py-24 text-white text-center">
            <div className="max-w-7xl mx-auto px-4 w-full">

                <img src={avataaars} alt="avatar" className="w-65 mx-auto mb-4" />

                <h2 className="font-bold text-3xl mb-3">HOME COMPONENT</h2>


                <div className="flex items-center justify-center mb-4">
                    <div className="w-24 h-1 bg-white"></div>
                    <span className="mx-3 text-3xl">★</span>
                    <div className="w-24 h-1 bg-white"></div>
                </div>


                <p className="text-base">
                    Graphic Artist - Web Designer - Illustrator
                </p>

            </div>
        </section>
    );
}
