import Navbar from "./Navbar";
import PopularMoviesTravels from "./Popularmovies-travles";
import Footer from "./Footer";
import PopularTravel from "./Poptravels";
import Bgimg from "../Img-icons/bg.jpg"

export default function Home() {
    return (<>

        <main
            className="min-h-screen bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${Bgimg})` }}
        >
            <Navbar />
            <div className="max-w-7xl mx-auto px-6 py-10">
            <PopularMoviesTravels />
            </div>
            <PopularTravel />
            <Footer />
        </main>
    </>
    );
}