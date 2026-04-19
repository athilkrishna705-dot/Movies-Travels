import { useMemo, useState } from "react";
import Joker from "../Img-icons/Joker.jpg";
import Spiderman from "../Img-icons/SPIDER-MAN_ NO WAY HOME.jpg";
import Johnwick from "../Img-icons/John wick.jpg";
import Parasite from "../Img-icons/Parasite.jpg";
import Homealone from "../Img-icons/Home alone.jpg";
import Interstellar from "../Img-icons/Interstellar.jpg";
import { Link } from "react-router-dom";

export default function PopularMoviesTravels() {
  const [expanded, setExpanded] = useState(false);

  const movies = useMemo(
    () => [
      {
        id: 1,
        title: "Joker",
        img: Joker,
        rating: 4,
      },
      {
        id: 2,
        title: "Spider-man no way home",
        img: Spiderman,
        rating: 5,
      },
      {
        id: 3,
        title: "John wick",
        img: Johnwick,
        rating: 4,
      },
      // extra (show when expanded)
      {
        id: 4,
        title: "Parasite",
        img: Parasite,
        rating: 4,
      },
      {
        id: 5,
        title: "Home Alone",
        img: Homealone,
        rating: 5,
      },
      {
        id: 6,
        title: "Interstellar",
        img: Interstellar,
        rating: 5,
      },
    ],
    []
  );

  const visibleMovies = expanded ? movies : movies.slice(0, 3);

  return (
    <section className="text-white">
      <h2 className="text-xl font-semibold mb-6">Popular movies</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {visibleMovies.map((m) => (
          <div
            key={m.id}
            className="bg-black/70 rounded-3xl overflow-hidden shadow-lg"
          >
            <img
              src={m.img}
              alt={m.title}
              className="w-full h-90 object-cover"
            />

            <div className="p-4">
              <p className="font-semibold">{m.title}</p>

              <div className="flex items-center justify-between mt-2">
                <div className="text-yellow-400 text-sm">
                  {"★".repeat(m.rating)}
                </div>

                <Link className="bg-white text-black text-xs px-4 py-2 rounded-full" to="/movies">
                  Book now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View more / View less */}
      <div className="mt-10 flex flex-col items-center">
        <button
          onClick={() => setExpanded((v) => !v)}
          className="text-lg font-medium hover:text-gray-200"
        >
          {expanded ? "View Less" : "View more"}
        </button>

        <div className="mt-4 h-px w-2/3 bg-white/20" />
      </div>
    </section>
  );
}