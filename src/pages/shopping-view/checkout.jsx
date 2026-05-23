import Address from "@/components/shopping-view/address";
import img from "../../assets/account.jpg";
import { useDispatch, useSelector } from "react-redux";
import UserCartItemsContent from "@/components/shopping-view/cart-items-content";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";

function ShoppingCheckout() {
const { cartItems } = useSelector((state) => state.shopCart);
const { user } = useSelector((state) => state.auth);

const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
const dispatch = useDispatch();
const { toast } = useToast();

const totalCartAmount =
cartItems?.items?.length > 0
? cartItems.items.reduce(
(sum, item) =>
sum +
(item?.salePrice > 0 ? item.salePrice : item.price) *
item.quantity,
0
)
: 0;

const handlePayment = async () => {
console.log("Razorpay Loaded:", window.Razorpay); // 🔥 DEBUG


// 🔴 Check if Razorpay script loaded
if (!window.Razorpay) {
  toast({
    title: "Razorpay SDK not loaded ❌",
    description: "Check index.html script",
    variant: "destructive",
  });
  return;
}

if (!cartItems || cartItems.items.length === 0) {
  toast({
    title: "Your cart is empty",
    variant: "destructive",
  });
  return;
}

if (!currentSelectedAddress) {
  toast({
    title: "Select address first",
    variant: "destructive",
  });
  return;
}

try {
  const res = await fetch("/api/shop/order/razorpay-order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: totalCartAmount,
    }),
  });

  const order = await res.json();
  console.log("Order from backend:", order); // 🔥 DEBUG

  const options = {
    key: "rzp_test_SegsbSbUc6cscU", // ✅ your key
    amount: order.amount,
    currency: "INR",
    order_id: order.id,
    name: "Ecommerce",
    description: "Order Payment",

    handler: async function (response) {
      console.log("Payment Success:", response); // 🔥 DEBUG

      await fetch("/api/shop/order/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          order_id: response.razorpay_order_id,
          payment_id: response.razorpay_payment_id,
          signature: response.razorpay_signature,
          userId: user?.id,
          cartItems: cartItems.items,
          addressInfo: currentSelectedAddress,
          totalAmount: totalCartAmount,
          cartId: cartItems?._id,
        }),
      });

      toast({
        title: "Payment Successful 🎉",
      });

      // 🔥 redirect after success
      window.location.href = "/shop/payment-success";
    },

    theme: {
      color: "#3399cc",
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
} catch (err) {
  console.log("ERROR:", err); // 🔥 DEBUG

  toast({
    title: "Payment Failed",
    variant: "destructive",
  });
}

};

return ( <div>
{/* Banner */} <div className="w-full h-[200px] overflow-hidden"> <img src={img} className="w-full h-full object-cover" /> </div>


  {/* Main Layout */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5 p-5">
    {/* Address */}
    <Address
      selectedId={currentSelectedAddress}
      setCurrentSelectedAddress={setCurrentSelectedAddress}
    />

    {/* Cart */}
    <div className="flex flex-col gap-4">
      {cartItems?.items?.length > 0 &&
        cartItems.items.map((item, index) => (
          <UserCartItemsContent key={index} cartItem={item} />
        ))}

      <div className="mt-6 flex justify-between font-bold">
        <span>Total</span>
        <span>₹{totalCartAmount}</span>
      </div>

      <Button onClick={handlePayment} className="w-full mt-4">
        Pay with Razorpay
      </Button>
    </div>
  </div>
</div>

);
}

export default ShoppingCheckout;
