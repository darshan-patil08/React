import { NavLink } from "react-router"
import {ShoppingCart,Box} from  'lucide-react'
const NavBar = () => {
  return (
    <div className="flex border rounded-md bg-blue-400 justify-between gap-5 items-center py-4 px-10">
        <h1>
            logo
        </h1>
        <div className="flex gap-10 items-center text-xl">
            <NavLink className={({isActive})=> isActive? "text-white": "text-black"} to="/main" end>Home</NavLink>
            <NavLink className={({isActive})=> isActive? "text-white": "text-black"} to="/main/product">Shop</NavLink>
            <NavLink className={({isActive})=> isActive? "text-white": "text-black"} to="/main/about">about</NavLink>
        </div>
        <div className="flex gap-4 items-center">
            <NavLink className={({isActive})=> isActive? "text-white": "text-black"} to="/main/cart">
                <ShoppingCart />
            </NavLink>
            <NavLink className={({isActive})=> isActive? "text-white": "text-black"} to="/main/orders"> 
                <Box />
            </NavLink>
            <button className="px-5 py-2 bg-red-500 rounded  text-white">Logout</button> 
        </div>
       
    </div>
  )
}

export default NavBar