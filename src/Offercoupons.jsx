import { useEffect, useState } from "react";

function Offercoupons()
{
    const[coupons,setcoupons]=useState([]);
    useEffect(()=>
    {
        fetch("http://localhost:3004/coupons")
        .then(data=>data.json())
        .then(data=>setcoupons(data))
        .catch(err=>console.log(err))
    },[])
    function applyCoupon(code){
  alert("Coupon Applied: " + code);
}
return(
    <>
     <div className="bg-blue-600 text-white py-6 text-center shadow-md">
        <h1 className="text-3xl font-bold">Available Coupons & Offers</h1>
        <p className="text-sm mt-1">Apply coupons to get exciting discounts</p>
      </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 m-5">
  {coupons.map((c) => (
    <div
      key={c.id}
      className="border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition"
    >
      <h2 className="text-lg font-bold text-green-600">{c.code}</h2>

      <p className="text-sm text-gray-600 mt-1">{c.description}</p>

      <p className="text-xs text-gray-500 mt-2">
        Min Purchase: ₹{c.minPurchase}
      </p>

      <p className="text-xs text-gray-500">
        Expiry: {c.expiry}
      </p>

    {c.status === "unused" && (
  <button
    onClick={() => applyCoupon(c.code)}
    className="mt-3 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
  >
    Apply
  </button>
)}
{c.status === "used" && (
  <button
    
    className="mt-3 bg-red-600 text-white px-4 py-1 rounded"
  >
   Already Used
  </button>
)}
    </div>
  ))}
</div>
    </>
);

}
export default Offercoupons