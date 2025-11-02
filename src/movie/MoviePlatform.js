// src/movie/MoviePlatform.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/* ---------------------------
   Helper UI components
   (kept local to avoid extra imports)
   --------------------------- */
function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`bg-gradient-to-b from-gray-900/70 to-black/60 rounded-2xl overflow-hidden shadow-2xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
function CardContent({ children, className = "", ...props }) {
  return (
    <div className={`p-4 ${className}`} {...props}>
      {children}
    </div>
  );
}
function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center px-3 py-2 rounded-lg font-semibold transition transform ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

/* ---------------------------
   Movies data (your 7 + 20 more = 27)
   --------------------------- */
const moviesData = [
  { title: "Inception", poster: "https://images5.alphacoders.com/112/thumb-1920-1122037.jpg" },
  { title: "Interstellar", poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
  { title: "The Dark Knight", poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { title: "Tenet", poster: "https://image.tmdb.org/t/p/w500/k68nPLbIST6NP96JmTxmZijEvCA.jpg" },
  { title: "Avengers: Endgame", poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
  { title: "Dune", poster: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg" },
  { title: "Joker", poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },

  { title: "Avatar", poster: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg" },
  { title: "Spider-Man: No Way Home", poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
  { title: "Black Panther", poster: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg" },
  { title: "Doctor Strange", poster: "https://image.tmdb.org/t/p/w500/xf8PbyQcR5ucXErmZNzdKR0s8ya.jpg" },
  { title: "Iron Man", poster: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg" },
  { title: "Captain America: The Winter Soldier", poster: "https://image.tmdb.org/t/p/w500/tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg" },
  { title: "Guardians of the Galaxy", poster: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg" },
  { title: "Thor: Ragnarok", poster: "https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg" },
  { title: "The Matrix", poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
  { title: "The Matrix Resurrections", poster: "https://image.tmdb.org/t/p/w500/8c4a8kE7PizaGQQnditMmI1xbRp.jpg" },
  { title: "John Wick", poster: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg" },
  { title: "John Wick: Chapter 4", poster: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg" },
  { title: "Oppenheimer", poster: "https://image.tmdb.org/t/p/w500/bafheEWsQUuAWC1poRTi8LWnqIg.jpg" },
  { title: "Barbie", poster: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg" },
  { title: "The Flash", poster: "https://image.tmdb.org/t/p/w500/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg" },
  { title: "The Batman", poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg" },
  { title: "Mission: Impossible – Fallout", poster: "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg" },
  { title: "Top Gun: Maverick", poster: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg" },
  { title: "No Time To Die", poster: "https://image.tmdb.org/t/p/w500/iUgygt3fscRoKWCV1d0C7FbM9TP.jpg" },
  { title: "The Lion King", poster: "https://image.tmdb.org/t/p/w500/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg" },
  { title: "Frozen II", poster: "https://image.tmdb.org/t/p/w500/pjeMs3yqRmFL3giJy4PMXWZTTPa.jpg" },
  { title: "Toy Story 4", poster: "https://image.tmdb.org/t/p/w500/w9kR8qbmQ01HwnvK4alvnQ2ca0L.jpg" },
  { title: "The Super Mario Bros. Movie", poster: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg" },
];

/* A special hidden movie that is NOT in the normal lists.
   It will only appear when the search text matches its title substring.
   Replace hiddenText with whatever secret text you want to hide. */
const hiddenMovie = {
  id: "secret-01",
  title: "Baahubali:The Epic",
  poster: "https://upload.wikimedia.org/wikipedia/en/b/b6/Baahubali_%E2%80%93_The_Epic.jpg", // reuse Joker poster or change
  hiddenText:
    "w4rz0n3{h1dd3n_1n_r34ct}",
};

/* ---------------------------
   Main Component
   --------------------------- */
export default function MoviePlatform() {
  // Trending: use first 4 movies from the list (or choose any)
  const trendingList = moviesData.slice(0, 4);
  const newReleases = moviesData.slice(0); // all movies (26+)

  // carousel states
  const [trendIndex, setTrendIndex] = useState(0);
  const newRef = useRef(null);

  // search & filtered state
  const [search, setSearch] = useState("");
  const [filteredNew, setFilteredNew] = useState(newReleases);
  const [showHidden, setShowHidden] = useState(false);

  // expanded card for search reveal
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    // filter new releases by search
    const q = search.trim().toLowerCase();
    if (!q) {
      setFilteredNew(newReleases);
      setShowHidden(false);
      setExpandedId(null);
      return;
    }
    const matched = newReleases.filter((m) => m.title.toLowerCase().includes(q));
    setFilteredNew(matched);

    // reveal the hidden card only when search matches its title substring
    setShowHidden(hiddenMovie.title.toLowerCase().includes(q));
    // keep expanded state cleared unless user clicks
    setExpandedId(null);
  }, [search]);

  /* ---------- Trending carousel controls ---------- */
  function prevTrend() {
    setTrendIndex((p) => (p - 1 + trendingList.length) % trendingList.length);
  }
  function nextTrend() {
    setTrendIndex((p) => (p + 1) % trendingList.length);
  }

  /* ---------- New releases scroll controls ---------- */
  function scrollNew(by = 1) {
    const el = newRef.current;
    if (!el) return;
    const cardWidth = el.querySelector(".movie-card")?.offsetWidth || 260;
    const gap = 24; // matches space-x class
    el.scrollBy({ left: (cardWidth + gap) * by, behavior: "smooth" });
  }

  /* ---------- Expand/Collapse for hidden/revealed cards ---------- */
  function toggleExpand(id) {
    setExpandedId((cur) => (cur === id ? null : id));
  }

  /* ---------- utility: hide native scrollbar ---------- */
  const noScrollbarClass = "scrollbar-hide"; // needs CSS snippet below

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 via-indigo-900 to-black text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold tracking-tight text-pink-400">MovieVerse</h1>

          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search movies..."
                className="w-64 md:w-96 pl-10 pr-4 py-2 rounded-full 
                bg-white text-black placeholder-gray-500 
                outline-none focus:ring-2 focus:ring-pink-500 transition"
              />
              <svg
                className="w-5 h-5 absolute left-3 top-2.5 text-gray-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
                <circle cx="11" cy="11" r="6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <Button className="bg-pink-600 hover:bg-pink-500">Sign In</Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-16">
        {/* ========== TRENDING (full-width slider showing one big poster at a time) ========== */}
        <section className="mt-8">
          <div className="relative rounded-xl overflow-hidden">
            {/* big hero card */}
            <div className="relative h-72 md:h-[480px] w-full">
              {trendingList.map((m, i) => {
                const active = i === trendIndex;
                return (
                  <motion.div
                    key={m.title}
                    initial={{ opacity: 0, scale: 0.98, x: active ? 0 : 50 }}
                    animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.98, x: active ? 0 : 50 }}
                    transition={{ duration: 0.6 }}
                    className={`absolute inset-0 transition-all duration-700 flex items-center ${
                      active ? "z-10" : "pointer-events-none -z-0"
                    }`}
                  >
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"
                      aria-hidden
                    />
                    <img
                      src={m.poster}
                      alt={m.title}
                      className="object-cover w-full h-full brightness-75"
                      style={{ transform: active ? "scale(1)" : "scale(1.02)" }}
                    />
                    <div className="absolute left-8 bottom-10 max-w-xl">
                      <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight">{m.title}</h3>
                      <p className="mt-3 max-w-md text-gray-300 hidden md:block">
                        A cinematic experience. (Replace with custom description as needed.)
                      </p>
                      <div className="mt-6 flex gap-3">
                        <Button className="bg-white text-black">Play</Button>
                        <Button className="bg-white/10">More Info</Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* transparent arrow buttons */}
            <button
              onClick={prevTrend}
              aria-label="previous"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-3 rounded-full shadow-lg backdrop-blur-sm"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={nextTrend}
              aria-label="next"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-3 rounded-full shadow-lg backdrop-blur-sm"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M9 6l6 6-6 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </section>

        {/* ========== NEW RELEASES (horizontal carousel with many cards) ========== */}
        <section className="mt-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">New Releases</h2>
            <div className="flex gap-2">
              <button
                onClick={() => scrollNew(-1)}
                className="bg-white/8 hover:bg-white/16 p-2 rounded-md"
                aria-label="scroll-left"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={() => scrollNew(1)}
                className="bg-white/8 hover:bg-white/16 p-2 rounded-md"
                aria-label="scroll-right"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M9 6l6 6-6 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <div
            ref={newRef}
            className={`flex gap-6 overflow-x-auto pb-4 ${noScrollbarClass} px-1`}
            style={{ scrollBehavior: "smooth" }}
          >
            {/* New release cards */}
            {filteredNew.map((m, idx) => {
              const id = m.title + "-" + idx;
              const isExpanded = expandedId === id;
              return (
                <motion.div
                  key={id}
                  className="movie-card min-w-[160px] md:min-w-[220px] relative"
                  layout
                  whileHover={{ scale: 1.03 }}
                >
                  <Card
                    className={`rounded-xl overflow-hidden transform transition-shadow duration-200 ${
                      isExpanded ? "shadow-2xl scale-105" : "hover:shadow-pink-600/40"
                    }`}
                    onClick={() => {
                      // if this is the hidden card (we'll check id match), expand
                      if (m.id === hiddenMovie.id) toggleExpand(id);
                    }}
                  >
                    <img src={m.poster} alt={m.title} className="w-full h-40 md:h-56 object-cover" />
                    <CardContent className="flex items-center justify-between gap-2">
                      <div className="truncate">
                        <div className="font-semibold">{m.title}</div>
                        <div className="text-xs text-gray-400">Movie • 202X</div>
                      </div>
                      <div>
                        <Button className="bg-pink-600 text-sm">Play</Button>
                      </div>
                    </CardContent>

                    {/* Expand area for the hidden card when clicked */}
                    {m.id === hiddenMovie.id && isExpanded && (
                      <div className="p-4 bg-black/70">
                        <p className="text-sm text-gray-200">{hiddenMovie.hiddenText}</p>
                        <div className="mt-3 flex gap-2">
                          <Button onClick={() => toggleExpand(null)} className="bg-white text-black">
                            Close
                          </Button>
                        </div>
                      </div>
                    )}
                  </Card>
                </motion.div>
              );
            })}

            {/* The special hidden movie card — only render when showHidden === true */}
            {showHidden && (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="movie-card min-w-[160px] md:min-w-[220px] relative"
              >
                <Card
                  className={`rounded-xl overflow-hidden transform transition-shadow duration-200 ${
                    expandedId === hiddenMovie.id ? "shadow-2xl scale-105" : "hover:shadow-pink-600/40"
                  }`}
                >
                  <img src={hiddenMovie.poster} alt={hiddenMovie.title} className="w-full h-40 md:h-56 object-cover" />
                  <CardContent className="flex items-center justify-between gap-2">
                    <div className="truncate">
                      <div className="font-semibold">{hiddenMovie.title}</div>
                      <div className="text-xs text-gray-400">Secret • Hidden</div>
                    </div>
                    <div>
                      <Button
                        onClick={() => toggleExpand(hiddenMovie.id)}
                        className="bg-pink-600 text-sm"
                      >
                        Reveal
                      </Button>
                    </div>
                  </CardContent>

                  {expandedId === hiddenMovie.id && (
  <div className="p-4 bg-black/70">
    <p className="text-sm text-gray-200 whitespace-pre-wrap">
      🎬 Hidden Movie: <strong>Baahubali: The Epic</strong>
      {"\n"}
      🔒 Secret Message → <span className="text-pink-400 font-semibold">w4rz0n3&#123;h1dd3n_1n_r34ct&#125;</span>
    </p>
    <div className="mt-3 flex gap-2">
      <Button onClick={() => toggleExpand(null)} className="bg-white text-black">
        Close
      </Button>
    </div>
  </div>
)}

                </Card>
              </motion.div>
            )}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-16 text-center text-gray-400">
          © 2025 MovieVerse — demo UI (pure frontend)
        </footer>
      </main>

      {/* -------------- Styles: hide scrollbar (Tailwind doesn't include by default) -------------- */}
      <style jsx global>{`
        /* hide scrollbar - modern browsers */
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
