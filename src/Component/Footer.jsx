export default function Footer() {
    return (
        <footer className="bg-[#2C3E50] w-full box-border">

            <div className="max-w-7xl mx-auto py-24 px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-white text-center">

                <div>
                    <h5 className="font-bold mb-4 text-xl">LOCATION</h5>
                    <p className="text-sm">
                        2215 John Daniel Drive<br />
                        Clark, MO 65243
                    </p>
                </div>

                <div>
                    <h5 className="font-bold mb-4 text-xl">AROUND THE WEB</h5>
                    <div className="flex justify-center gap-3">
                        <a href="#" className="w-10 h-10 rounded-full bg-[#34495e] flex items-center justify-center text-white text-xl hover:bg-white hover:text-[#1ABC9C] transition">
                            <i className="fab fa-facebook-f"></i>
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-[#34495e] flex items-center justify-center text-white text-xl hover:bg-white hover:text-[#1ABC9C] transition">
                            <i className="fab fa-twitter"></i>
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-[#34495e] flex items-center justify-center text-white text-xl hover:bg-white hover:text-[#1ABC9C] transition">
                            <i className="fab fa-linkedin-in"></i>
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-[#34495e] flex items-center justify-center text-white text-xl hover:bg-white hover:text-[#1ABC9C] transition">
                            <i className="fas fa-globe"></i>
                        </a>
                    </div>
                </div>

                <div>
                    <h5 className="font-bold mb-4 text-xl">ABOUT FREELANCER</h5>
                    <p className="text-sm">
                        Freelance is a free to use, licensed Bootstrap theme created by Route
                    </p>
                </div>

            </div>

            <div className="bg-[#18222B] text-white text-center py-4 text-sm">
                Copyright © Your Website 2021
            </div>
        </footer>
    );
}
