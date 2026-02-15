import { CartItem, Root2 } from "@/schema/allOrder/allOrder"
import { GetMyToken } from "@/utilites/getMyToken"
import { jwtDecode } from "jwt-decode"

export default async function Orders() {




 const token =await GetMyToken()
 console.log(token?.token)
 if(!token?.token) {throw new Error('you should login first')}
 const {id}:{id:string} = jwtDecode(token?.token);
 console.log(id)

const respones=await  fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${id}`,{
  method:'GET',
    headers:{'Content-Type':'application/json'}
  }
    )
    const  orders =await respones.json()
    console.log(orders)
 



 return (
    <div className="max-w-5xl mx-auto p-6">

      <h2 className="text-2xl font-bold mb-6">
        My Orders ({orders.length})
      </h2>

      {orders.map((order:Root2) => (
        <div
          key={order._id}
          className="bg-white rounded-2xl shadow-md p-6 mb-6 border hover:shadow-lg transition"
        >

          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-sm text-gray-500">
                Order #{order.id}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>

            <div className="text-right">
              <p className="font-bold text-lg">
                {order.totalOrderPrice} EGP
              </p>

              <span
                className={`px-3 py-1 text-xs rounded-full ${
                  order.isPaid
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {order.isPaid ? "Paid" : "Not Paid"}
              </span>
            </div>
          </div>

          {/* Products */}
          <div className="border-t pt-4 space-y-3">
            {order.cartItems.map((item:CartItem) => (
              <div
                key={item._id}
                className="flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">
                    {item.product.title}
                  </p>
                  <p className="text-sm text-gray-500">
                    Qty: {item.count}
                  </p>
                </div>

                <p className="font-semibold">
                  {item.price} EGP
                </p>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t mt-4 pt-4 text-sm text-gray-600">
            <p>
              Shipping to: {order.shippingAddress.city}
            </p>
            <p>
              Payment Method: {order.paymentMethodType}
            </p>
          </div>

        </div>
      ))}

    </div>
  )
}













