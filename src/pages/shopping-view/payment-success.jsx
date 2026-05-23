import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

function PaymentSuccessPage() {
const navigate = useNavigate();

return ( <div className="flex items-center justify-center h-screen bg-gray-50"> <Card className="p-10 text-center shadow-lg rounded-2xl"> <CardHeader className="p-0"> <CardTitle className="text-3xl font-bold text-green-600">
🎉 Payment Successful! </CardTitle> </CardHeader>


    <CardContent className="mt-4">
      <p className="text-gray-600">
        Your order has been placed successfully.
      </p>

      <div className="flex flex-col gap-3 mt-6">
        <Button onClick={() => navigate("/shop/orders")}>
          View Orders
        </Button>

        <Button
          variant="outline"
          onClick={() => navigate("/shop/home")}
        >
          Continue Shopping
        </Button>
      </div>
    </CardContent>
  </Card>
</div>


);
}

export default PaymentSuccessPage;
