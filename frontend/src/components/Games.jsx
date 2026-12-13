import { useEffect, useState, useMemo } from "react";

import GameCard from "./GameCard";
import GameSkeleton from "./GameSkeleton";
import ErrorState from "./ErrorState";
import { API_URL } from "../config/api";

function Games({
    active = "All Games",
    search = "",
    sort = "default",
    setSort,
    category = "All",
    setCategory,
    showFilters = false
}) {
    const [games, setGames] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    // FETCH DATA FROM DJANGO API

    useEffect(() => {
        const controller = new AbortController();

        const loadData = async () => {
            setLoading(true);
            setError("");

            try {
                const [gamesResponse, categoriesResponse] =
                    await Promise.all([
                        fetch(`${API_URL}/games/`, {
                            signal: controller.signal
                        }),
                        fetch(`${API_URL}/categories/`, {
                            signal: controller.signal
                        })
                    ]);

                if (!gamesResponse.ok || !categoriesResponse.ok) {
                    throw new Error("Could not load store data.");
                }

                const gamesData = await gamesResponse.json();
                const categoriesData = await categoriesResponse.json();

                if (!controller.signal.aborted) {
                    setGames(gamesData.results ?? gamesData);
                    setCategories(
                        categoriesData.results ?? categoriesData
                    );
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        loadData();

        return () => controller.abort();

    }, [retry]);

    // OPTIMIZED FILTERING AND SORTING

    const sortedGames = useMemo(() => {
        const hasDiscount = (game) =>
            game.discount_price != null &&
            Number(game.discount_price) < Number(game.price);

        const getPrice = (game) =>
            Number(
                hasDiscount(game)
                    ? game.discount_price
                    : game.price
            );

        const searchTerm = search.trim().toLowerCase();

        const filteredGames = games.filter((game) => {
            const matchesSearch = game.name
                .toLowerCase()
                .includes(searchTerm);

            let matchesPlatform = true;

            if (active === "PS5" || active === "PS4") {
                matchesPlatform =
                    game.platform === active ||
                    game.platform.toLowerCase() === "both";

            } else if (active === "Offers") {
                matchesPlatform = hasDiscount(game);

            } else if (active === "Popular") {
                matchesPlatform = game.is_popular;

            } else if (active !== "All Games") {
                matchesPlatform =
                    game.category?.name === active;
            }

            const matchesCategory =
                category === "All" ||
                String(game.category?.id) === String(category);

            return (
                matchesSearch &&
                matchesPlatform &&
                matchesCategory
            );
        });

        return filteredGames.sort((a, b) => {
            switch (sort) {
                case "price-low":
                    return getPrice(a) - getPrice(b);

                case "price-high":
                    return getPrice(b) - getPrice(a);

                case "name":
                    return a.name.localeCompare(b.name);

                case "newest":
                    return new Date(b.created_at) -
                        new Date(a.created_at);

                default:
                    return 0;
            }
        });

    }, [games, active, search, category, sort]);

    return (
        <section className="games-section" id="games">

            <div className="store-toolbar">

                <div>
                    <h2>
                        {active === "Offers"
                            ? "Discounted Games"
                            : active === "All Games"
                                ? "All Games"
                                : active === "PS5" || active === "PS4"
                                    ? `${active} Games`
                                    : active}
                    </h2>

                    <p>
                        {loading
                            ? "Loading games..."
                            : error
                                ? "Unable to load games"
                                : `${sortedGames.length} ${
                                    sortedGames.length === 1
                                        ? "game"
                                        : "games"
                                } found`}
                    </p>
                </div>

                {showFilters && (
                    <div className="store-filters">

                        <select
                            aria-label="Filter by category"
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value)
                            }
                        >
                            <option value="All">
                                All Categories
                            </option>

                            {categories.map((item) => (
                                <option
                                    key={item.id}
                                    value={item.id}
                                >
                                    {item.name}
                                </option>
                            ))}
                        </select>

                        <select
                            aria-label="Sort games"
                            value={sort}
                            onChange={(e) =>
                                setSort(e.target.value)
                            }
                        >
                            <option value="default">
                                Default
                            </option>

                            <option value="price-low">
                                Price: Low to High
                            </option>

                            <option value="price-high">
                                Price: High to Low
                            </option>

                            <option value="name">
                                Name: A-Z
                            </option>

                            <option value="newest">
                                Recently Added
                            </option>
                        </select>

                    </div>
                )}

            </div>

            {loading ? (
                <div
                    className="games-grid"
                    role="status"
                    aria-label="Loading games"
                    aria-busy="true"
                >
                    {Array.from({ length: 8 }, (_, index) => (
                        <GameSkeleton key={index} />
                    ))}
                </div>

            ) : error ? (
                <ErrorState
                    onRetry={() =>
                        setRetry(previous => previous + 1)
                    }
                />

            ) : sortedGames.length === 0 ? (
                <div className="empty-games">
                    <h2>No games found</h2>
                    <p>Try another search or category.</p>
                </div>

            ) : (
                <div className="games-grid">
                    {sortedGames.map((game) => (
                        <GameCard
                            key={game.id}
                            game={game}
                        />
                    ))}
                </div>
            )}

        </section>
    );
}

export default Games;