import { X, ShoppingBag, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import CardContants from "../Cart/CardContants";

const CartDrawer = ({ drawerOpen, toggleCartDrawer }) => {
  const { totalAmount } = useSelector((state) => state.cart);

  return (
    <>
      {/* Overlay */}
      {drawerOpen && (
        <div
          onClick={toggleCartDrawer}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[90]"
        />
      )}

      {/* Drawer */}
      <div
        className={`
          fixed top-0 right-0 h-full w-full sm:w-[420px]
          bg-white z-[100]
          transform transition-transform duration-300 ease-in-out
          ${drawerOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-6 border-b">
          <h2 className="text-xl font-serif tracking-widest uppercase">Your Cart</h2>
          <button
            onClick={toggleCartDrawer}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Content */}
        <div className="p-1 px-5 space-y-4 overflow-y-auto h-[calc(100%-240px)]">
          <CardContants />
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 w-full border-t p-6 bg-white space-y-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="flex justify-between items-center mb-2 px-1">
            <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Subtotal</span>
            <span className="text-primary font-serif text-xl font-medium">₹{Number(totalAmount || 0).toLocaleString()}</span>
          </div>
          <Link
            to="/checkout"
            onClick={toggleCartDrawer}
            className="w-full py-4 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-primary transition-all duration-300 flex items-center justify-center gap-2 rounded-sm shadow-lg shadow-gray-100/20"
          >
            Checkout
            <ChevronRight size={14} />
          </Link>
          <button
            onClick={toggleCartDrawer}
            className="w-full py-3 text-[9px] uppercase tracking-widest text-gray-400 hover:text-primary transition-colors font-bold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;