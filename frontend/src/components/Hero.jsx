import heroImage from "../assets/hero.jpg";
import { FiArrowRight } from "react-icons/fi";

function Hero() {

    const scrollToGames = () => {

        document.getElementById("games")?.scrollIntoView({
            behavior: "smooth"
        });

    };

    return (

        <section
            className="hero"
            style={{ backgroundImage: `url(${heroImage})` }}
        >

            <div className="hero-content">

                <span className="hero-label">
                    WELCOME TO VICE CITY
                </span>

                <h1>Grand Theft Auto VI</h1>

                <p>
                    Experience the next evolution of open-world
                    gaming. A new adventure awaits in Leonida.
                </p>

                <button
                    className="hero-btn"
                    onClick={scrollToGames}
                >
                    Discover More <FiArrowRight />
                </button>

            </div>

        </section>

    );

}

export default Hero;