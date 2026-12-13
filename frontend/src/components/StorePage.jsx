import { useState } from "react";
import { FiTag } from "react-icons/fi";
import { FaPlaystation } from "react-icons/fa";

import Games from "./Games";

function StorePage({ platform, search }) {

    const [sort, setSort] = useState("default");
    const [category, setCategory] = useState("All");

    const isOffers = platform === "Offers";

    return (
        <section className="store-page">

            <div className={`store-banner ${
                isOffers ? "offers-banner" : ""
            }`}>

                {isOffers ? <FiTag /> : <FaPlaystation />}

                <span className="store-label">
                    PLAYSTATION STORE
                </span>

                <h1>
                    {isOffers
                        ? "Exclusive Offers"
                        : `${platform} Games`}
                </h1>

                <p>
                    {isOffers
                        ? "Discover incredible deals on your favorite games."
                        : `Explore the best games available for ${platform}.`}
                </p>

            </div>

            <Games
                active={platform}
                search={search}
                sort={sort}
                setSort={setSort}
                category={category}
                setCategory={setCategory}
                showFilters={true}
            />

        </section>
    );
}

export default StorePage;