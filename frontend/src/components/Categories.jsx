function Categories({ active, setActive }) {

    const categories = ["All Games", "PS5", "PS4", "Offers"];

    return (
        <section className="categories">
            <h2>Explore Games</h2>

            <div className="category-buttons">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={active === category ? "active" : ""}
                        onClick={() => setActive(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </section>
    );
}

export default Categories;