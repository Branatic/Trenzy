import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

interface CartDropdownProps {
    isOpen: boolean;
    onClose: () => void;
}

const CartDropdown = ({ isOpen, onClose }: CartDropdownProps) => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-40"
                onClick={onClose}
            />

            {/* Dropdown */}
            <div
                className="absolute right-0 top-full mt-2 w-96 bg-white rounded-lg shadow-2xl z-50 overflow-hidden"
                style={{ maxHeight: '80vh' }}
            >
                {/* Header */}
                <div
                    className="p-4 border-b"
                    style={{
                        backgroundColor: '#FFF5E5',
                        borderColor: '#e8e0dc'
                    }}
                >
                    <div className="flex items-center justify-between">
                        <h3
                            className="text-xl font-bold"
                            style={{
                                fontFamily: "'Baloo 2', cursive",
                                color: '#622503'
                            }}
                        >
                            Shopping Cart ({cartCount})
                        </h3>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700"
                        >
                            ✕
                        </Button>
                    </div>
                </div>

                {/* Cart Items */}
                <div className="overflow-y-auto" style={{ maxHeight: 'calc(80vh - 200px)' }}>
                    {cartItems.length === 0 ? (
                        <div className="p-8 text-center">
                            <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                            <p
                                className="text-gray-500"
                                style={{ fontFamily: "'Baloo 2', cursive" }}
                            >
                                Your cart is empty
                            </p>
                        </div>
                    ) : (
                        <div className="p-4 space-y-4">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex gap-4 p-3 rounded-lg"
                                    style={{ backgroundColor: '#f9f9f9' }}
                                >
                                    {/* Product Info */}
                                    <div className="flex-1">
                                        <h4
                                            className="font-bold text-base mb-1"
                                            style={{
                                                fontFamily: "'Baloo 2', cursive",
                                                color: '#622503'
                                            }}
                                        >
                                            {item.name}
                                        </h4>
                                        <p
                                            className="text-sm font-semibold mb-2"
                                            style={{
                                                fontFamily: "'Baloo 2', cursive",
                                                color: '#DD4000'
                                            }}
                                        >
                                            {item.price}
                                        </p>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="h-7 w-7 p-0"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                style={{
                                                    borderColor: '#622503',
                                                    color: '#622503'
                                                }}
                                            >
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span
                                                className="w-8 text-center font-semibold"
                                                style={{ fontFamily: "'Baloo 2', cursive" }}
                                            >
                                                {item.quantity}
                                            </span>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="h-7 w-7 p-0"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                style={{
                                                    borderColor: '#622503',
                                                    color: '#622503'
                                                }}
                                            >
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>

                                    {/* Remove Button */}
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div
                        className="p-4 border-t"
                        style={{
                            backgroundColor: '#FFF5E5',
                            borderColor: '#e8e0dc'
                        }}
                    >
                        <div className="flex justify-between items-center mb-3">
                            <span
                                className="text-lg font-bold"
                                style={{
                                    fontFamily: "'Baloo 2', cursive",
                                    color: '#622503'
                                }}
                            >
                                Total:
                            </span>
                            <span
                                className="text-2xl font-black"
                                style={{
                                    fontFamily: "'Baloo 2', cursive",
                                    color: '#DD4000'
                                }}
                            >
                                Rs. {cartTotal.toFixed(2)}
                            </span>
                        </div>
                        <Link to="/cart" onClick={onClose}>
                            <Button
                                className="w-full font-bold text-base py-5 rounded-full"
                                style={{
                                    backgroundColor: '#DD4000',
                                    color: '#ffffff',
                                    fontFamily: "'Baloo 2', cursive"
                                }}
                            >
                                View Cart & Checkout
                            </Button>
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartDropdown;
