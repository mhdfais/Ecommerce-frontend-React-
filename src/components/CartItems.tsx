import { FaTrash } from "react-icons/fa"
import type { CartItemProps } from "../types/Types"
import { useSelector } from "react-redux"
import type { RootState } from "../redux/store"


const CartItems = ({product,onRemove,increase,decrease}:CartItemProps) => {
    const cartItems=useSelector((state:RootState)=>state.cart.items)
    const item=cartItems.find(item=>item.id===product.id)
    let productTotal=product.price
    if(item){
        productTotal=item.price*item.quantity!
    }
    // const dispatch=useDispatch()
  return (
   
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex gap-4 items-start">
        <img src={product.image} alt={product.title} className="w-20 h-20 object-contain rounded" />
        <div>
          <h3 className="font-semibold text-sm">{product.title}</h3>
          <p className="text-md text-gray-700">Unit Price{"  "}${product.price}</p> 
          <p className=" font-bold mt-2">x{product.quantity} Price:{"   "}{productTotal.toFixed(2)}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center border px-2 py-1 rounded-full bg-black text-white">
          <button className="cursor-pointer" onClick={() =>decrease()}>-</button>
          <span className="mx-3">{product.quantity}</span>
          <button className="cursor-pointer" onClick={() => increase()}>+</button>
        </div>
        <button onClick={onRemove} className="text-red-500 cursor-pointer">
          <FaTrash />
        </button>
      </div>
    </div>
  )
}

export default CartItems