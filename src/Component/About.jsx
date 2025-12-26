export default function About() {
    return (
        <section className="bg-[#1ABC9C] min-h-screen flex items-center py-24 text-white text-center">
            <div className="max-w-7xl mx-auto px-4 w-full">

                <h2 className="text-4xl font-bold mb-8">ABOUT COMPONENT</h2>

                <div className="flex items-center justify-center mb-12">
                    <div className="w-24 h-1 bg-white"></div>
                    <span className="mx-4 text-3xl">★</span>
                    <div className="w-24 h-1 bg-white"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-base">
                    <p className="max-w-xs mx-auto md:max-w-none md:mx-0">
                        Freelancer is a free bootstrap theme created by Route. The download
                        includes the complete source files including HTML, CSS, and
                        JavaScript as well as optional SASS stylesheets for easy
                        customization.
                    </p>

                    <p className="max-w-xs mx-auto md:max-w-none md:mx-0">
                        Freelancer is a free bootstrap theme created by Route. The download
                        includes the complete source files including HTML, CSS, and
                        JavaScript as well as optional SASS stylesheets for easy
                        customization.
                    </p>
                </div>


            </div>
        </section>
    );
}
