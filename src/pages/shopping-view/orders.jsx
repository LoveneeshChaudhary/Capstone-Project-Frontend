import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

function OrdersPage() {
const { user } = useSelector((state) => state.auth);
const [orders, setOrders] = useState([]);

useEffect(() => {
const fetchOrders = async () => {
try {
const res = await fetch(`/api/shop/order/get/${user?.id}`);
const data = await res.json();


    if (data.success) {
      setOrders(data.data);
    }
  } catch (err) {
    console.log(err);
  }
};

if (user?.id) {
  fetchOrders();
}


}, [user]);

return ( <div className="p-5"> <h1 className="text-2xl font-bold mb-5">My Orders</h1>

```
  {orders.length === 0 ? (
    <p>No orders found.</p>
  ) : (
    orders.map((order) => (
      <Card key={order._id} className="mb-5">
        <CardHeader>
          <CardTitle>
            Order ID: {order._id.slice(-6)}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p><strong>Total:</strong> ₹{order.totalAmount}</p>
          <p><strong>Status:</strong> {order.orderStatus}</p>
          <p><strong>Payment:</strong> {order.paymentMethod}</p>

          <div className="mt-3">
            <strong>Items:</strong>
            {order.cartItems.map((item, index) => (
              <div key={index} className="ml-3 text-sm">
                • {item.title} × {item.quantity}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    ))
  )}
</div>


);
}

export default OrdersPage;
