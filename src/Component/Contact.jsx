import React from "react";

export default function Contact() {
    return (
        <section className="bg-white py-24">
            <div className="container mx-auto text-center px-4">

                <h2 className="font-bold text-3xl mb-4">CONTACT SECTION</h2>

                <div className="flex items-center justify-center mb-12">
                    <div className="w-24 h-1 bg-gray-800"></div>
                    <span className="text-gray-800 text-3xl mx-3">★</span>
                    <div className="w-24 h-1 bg-gray-800"></div>
                </div>

                <form className="max-w-xl mx-auto text-left">

                    <div className="relative mb-10 border-b-2 border-gray-400 rounded-lg focus-within:border-teal-500">
                        <input
                            type="text"
                            required
                            className="peer w-full bg-transparent border-none outline-none text-base py-3"
                            placeholder=" "
                        />
                        <label className="absolute left-0 top-3 text-gray-500 text-base transition-all duration-300 ease-in-out
                              peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base
                              peer-focus:-top-2  peer-focus:text-teal-500 peer-focus:text-sm">
                            UserName
                        </label>
                    </div>

                    <div className="relative mb-10 border-b-2 border-gray-400 rounded-lg focus-within:border-teal-500">
                        <input
                            type="number"
                            required
                            className="peer w-full bg-transparent border-none outline-none text-base py-3"
                            placeholder=" "
                        />
                        <label className="absolute left-0 top-3 text-gray-500 text-base transition-all duration-300 ease-in-out
                              peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base
                              peer-focus:-top-2  peer-focus:text-teal-500 peer-focus:text-sm">
                            UserAge
                        </label>
                    </div>

                    <div className="relative mb-10 border-b-2 border-gray-400 rounded-lg focus-within:border-teal-500">
                        <input
                            type="email"
                            required
                            className="peer w-full bg-transparent border-none outline-none text-base py-3"
                            placeholder=" "
                        />
                        <label className="absolute left-0 top-3 text-gray-500 text-base transition-all duration-300 ease-in-out
                              peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base
                              peer-focus:-top-2  peer-focus:text-teal-500 peer-focus:text-sm">
                            UserEmail
                        </label>
                    </div>

                    <div className="relative mb-10 border-b-2 border-gray-400 rounded-lg focus-within:border-teal-500">
                        <input
                            type="password"
                            required
                            className="peer w-full bg-transparent border-none outline-none text-base py-3"
                            placeholder=" "
                        />
                        <label className="absolute left-0 top-3 text-gray-500 text-base transition-all duration-300 ease-in-out
                              peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base
                              peer-focus:-top-2  peer-focus:text-teal-500 peer-focus:text-sm">
                            UserPassword
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="bg-teal-500 text-white px-6 py-2 rounded-md hover:bg-teal-600"
                    >
                        Send Message
                    </button>

                </form>
            </div>
        </section>
    );
}
