import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import toast from "react-hot-toast";

const CartContext = createContext();

export function CartProvider({ children }) {

    const [cart, setCart] = useState(() => {

        try {
            const savedCart = JSON.parse(
                localStorage.getItem("cart")
            );

            return Array.isArray(savedCart) ? savedCart : [];

        } catch {
            return [];
        }

    });

    // Save cart to localStorage

    useEffect(() => {

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

    }, [cart]);

    // Add game to cart

    const addToCart = (game) => {

        if (game.stock <= 0) {

            toast.error("Out of stock!");
            return;

        }

        const existingGame = cart.find(
            item => item.id === game.id
        );

        if (
            existingGame &&
            existingGame.quantity >= game.stock
        ) {

            toast.error("Stock limit reached!");
            return;

        }

        setCart(previous => {

            const existing = previous.find(
                item => item.id === game.id
            );

            if (existing) {

                return previous.map(item =>

                    item.id === game.id

                        ? {
                            ...item,
                            ...game,
                            quantity: Math.min(
                                item.quantity + 1,
                                game.stock
                            )
                        }

                        : item

                );

            }

            return [
                ...previous,
                {
                    ...game,
                    quantity: 1
                }
            ];

        });

        toast.success(`${game.name} added to cart!`);

    };

    // Remove game from cart

    const removeFromCart = (id) => {

        setCart(previous =>
            previous.filter(item => item.id !== id)
        );

        toast.success("Game removed from cart!");

    };

    // Change game quantity

    const changeQuantity = (id, quantity) => {

        setCart(previous =>

            previous.map(item =>

                item.id === id

                    ? {
                        ...item,
                        quantity: Math.max(
                            1,
                            Math.min(quantity, item.stock)
                        )
                    }

                    : item

            )

        );

    };

    // Clear cart after successful checkout

    const clearCart = () => {

        setCart([]);

    };

    // Calculate total quantity

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Calculate estimated total price

    const totalPrice = cart.reduce((total, item) => {

        const price =
            item.discount_price != null &&
            Number(item.discount_price) < Number(item.price)

                ? Number(item.discount_price)

                : Number(item.price);

        return total + price * item.quantity;

    }, 0);

    return (

        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            changeQuantity,
            clearCart,
            totalItems,
            totalPrice
        }}>

            {children}

        </CartContext.Provider>

    );
}

export function useCart() {

    return useContext(CartContext);

}