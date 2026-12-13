function GameSkeleton() {

    return (

        <article
            className="game-skeleton"
            aria-hidden="true"
        >

            <div className="skeleton-image skeleton"></div>

            <div className="skeleton-info">

                <div className="skeleton-platform skeleton"></div>

                <div className="skeleton-title skeleton"></div>

                <div className="skeleton-category skeleton"></div>

                <div className="skeleton-bottom">

                    <div className="skeleton-price skeleton"></div>

                    <div className="skeleton-button skeleton"></div>

                </div>

            </div>

        </article>

    );

}

export default GameSkeleton;