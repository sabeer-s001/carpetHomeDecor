import { Minus, Plus, Trash2 } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { deleteCartItem, updateCartQuantity } from "../../store/cart-slice";
import { toast } from "sonner";

const CartContents = () => {
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const { productList } = useSelector((state) => state.shop);


  function handleUpdateQuantity(getCartItem, typeOfAction) {
    if (typeOfAction == "plus") {
      let getCartItems = [...cartItems];
      const indexOfCurrentCartItem = getCartItems.findIndex(
        (item) => item.productId === getCartItem.productId
      );

      const getCurrentProductIndex = productList && productList.length > 0 ? productList.findIndex(
        (product) => product._id === getCartItem.productId
      ) : -1;

      if (getCurrentProductIndex > -1) {
        const getTotalStock = productList[getCurrentProductIndex].totalStock;

        if (indexOfCurrentCartItem > -1) {
          if (getCartItems[indexOfCurrentCartItem].quantity + 1 > getTotalStock) {
            toast.error(`Only ${getTotalStock} quantity can be added for this item`);

            return;
          }
        }
      }
    }

    dispatch(
      updateCartQuantity({
        userId: user?.id,
        productId: getCartItem?.productId,
        quantity:
          typeOfAction === "plus"
            ? getCartItem?.quantity + 1
            : getCartItem?.quantity - 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        toast.success("Cart item is updated successfully");
      }
    });
  }

  function handleCartItemDelete(getCartItem) {
    dispatch(
      deleteCartItem({ userId: user?.id, productId: getCartItem?.productId })
    ).then((data) => {
      if (data?.payload?.success) {
        toast.success("Cart item is deleted successfully");
      }
    });
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400 font-light">
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {cartItems && cartItems.length > 0 && cartItems.map((product) => (
        <div
          key={product?.productId}
          className="flex gap-4 border-b border-border/50 py-6 last:border-0"
        >
          {/* Product Image */}
          <img
            src={product?.image || null}
            alt={product?.title}
            className="w-20 h-24 object-cover rounded-sm bg-gray-50"
          />

          {/* Product Info */}
          <div className="flex-1">
            <h3 className="text-sm font-serif text-foreground line-clamp-1 pr-4">
              {product?.title}
            </h3>

            <p className="text-sm font-bold text-primary mt-1">
              ₹{product?.salePrice > 0 ? product?.salePrice : product?.price}
            </p>

            {/* Quantity + Remove */}
            <div className="flex items-center justify-between mt-3">
              {/* Quantity Controls */}
              <div className="flex items-center gap-3">
                <button
                  disabled={product?.quantity === 1}
                  onClick={() => handleUpdateQuantity(product, "minus")}
                  className="w-8 h-8 flex items-center justify-center border border-border/60 hover:border-primary hover:text-primary transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <Minus size={12} />
                </button>
                <span className="text-xs font-medium w-4 text-center">
                  {product?.quantity}
                </span>
                <button
                  onClick={() => handleUpdateQuantity(product, "plus")}
                  className="w-8 h-8 flex items-center justify-center border border-border/60 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <Plus size={12} />
                </button>
              </div>

              {/* Remove */}
              <button
                onClick={() => handleCartItemDelete(product)}
                className="text-gray-400 hover:text-red-500 transition-colors"
                aria-label="Remove item"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartContents;

