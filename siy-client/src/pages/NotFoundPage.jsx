import sidImage from '../assets/pics/sid.jpg'; 

function NotFoundPage() {
    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">


            <h2 className="absolute top-6 text-gray-500 tracking-widest text-sm">
                FORMULA 1 EXPERIENCE
            </h2>

            <div className="flex flex-col items-center">
                <img
                    src={sidImage}
                    alt="404 Sid Meme"
                    className="w-64 md:w-80 lg:w-96 rounded-2xl shadow-2xl border border-red-500"
                />

                <h1 className="mt-8 text-5xl md:text-6xl font-extrabold text-red-500 tracking-wide">
                    404
                </h1>

                <p className="text-xl md:text-2xl mt-2 text-gray-300">
                    Not Found
                </p>


                <p className="mt-4 text-gray-500 text-center max-w-md">
                    Looks like you spun out of the track. This page doesn’t exist.
                </p>

                <a
                    href="/"
                    className="mt-8 px-6 py-3 bg-red-600 hover:bg-red-700 transition rounded-full font-semibold shadow-lg"
                >
                    Back to Pit Lane
                </a>
            </div>

        </div>
    );
}

export default NotFoundPage;