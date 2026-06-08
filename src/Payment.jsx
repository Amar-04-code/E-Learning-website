import { useContext, useState, useEffect, } from "react";
import { DataContext } from "./Courses";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Payment() {
  const { enrolled, setenrolled } = useContext(DataContext);
  const { payvalue, setpayvalue } = useContext(DataContext);
  const [promo, setpromo] = useState([]);
  const [codevalue, setcodevalue] = useState("");
  const { notification, setnotification } = useContext(DataContext);
  const [finalcost, setfinalcost] = useState(0);
  const { mycourses, setmycourses } = useContext(DataContext);
  const{Loggedname}=useContext(DataContext);
  const [promocodeApplied, setpromocodeApplied] = useState(false);

const navigate=useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3004/coupons")
      .then(res => setpromo(res.data))
      .catch(err => console.log(err))
  }, [])


  const totalValue = enrolled.reduce((total, course) => {
    const price =
      course.originalPrice -
      (course.originalPrice * course.discount) / 100;

    return total + price;
  }, 0);



  useEffect(() => {
    setfinalcost(Math.round(totalValue - (totalValue * 10) / 100));

  }, [enrolled]);


  function HandlePromo() {
    const appliedpromocode = promo.find((data) => data.code.toLowerCase() === codevalue.toLowerCase() && data.status === "unused")
    if (appliedpromocode) {
      axios.patch(`http://localhost:3004/coupons/${appliedpromocode.id}`, { status: "used" });
      if (appliedpromocode.discountType === "flat") {
        setfinalcost(finalcost - appliedpromocode.value)
      }
      else if (appliedpromocode.discountType === "percentage") {
        setfinalcost(finalcost - (finalcost * appliedpromocode.value) / 100)
      }
      setpromocodeApplied(true);
      setnotification((prev) => [
        ...prev,
        `${appliedpromocode.code} Promocode Applied  successfully`,
      ]);
      setcodevalue("");
    }
    else {
      alert("Promo Code Invalid Or Already Applied")
    }
  }

function handlepayment() {
  setmycourses((prev) => [...prev, ...enrolled]);
  setenrolled([]);

  setnotification((prev) => [
    ...prev,
    "Payment Done Successfully Continue Learning through My Courses",
  ]);
axios.post("http://localhost:3005/totalpayments", {
  Name:Loggedname,
  courses: enrolled,
  totalAmount: finalcost,
  paymentDate: new Date()
})
.then(res => console.log(res.data))
.catch(err => console.log(err));

  alert("Payment Done Successfully");
  navigate("/Mycoursespage");
}
  return (

    <>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-10">


        <div className="flex items-center w-[600px] mb-10">

          <div className="flex items-center">
            <div className="w-6 h-6 bg-green-500 rounded-full"></div>
            <span className="ml-2 text-sm font-medium">Shopping Cart</span>
          </div>

          <div className="flex-1 h-1 bg-green-500 mx-4"></div>

          <div className="flex items-center">
            <div className="w-6 h-6 bg-green-500 rounded-full"></div>
            <span className="ml-2 text-sm font-medium">Payment Details</span>
          </div>

          <div className="flex-1 h-1 bg-gray-300 mx-4"></div>

          <div className="flex items-center">
            <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
            <span className="ml-2 text-sm text-gray-500">Confirmation</span>
          </div>

        </div>
        <div className="w-[360px] bg-white shadow-xl p-6 border rounded-lg">

          <h2 className="text-xl font-semibold mb-4 text-center">Order Summary</h2>
          <span className="font-medium">Courses</span>

          {enrolled.map((datas, index) => (
            <div key={index} className="flex justify-between mb-2">
              <span></span>
              <span>{datas.name}</span>
            </div>
          ))}

          <div className="flex justify-between text-gray-700 mb-2">

            <span>Course Price</span>
            <span>₹{totalValue}</span>
          </div>

          <div className="flex justify-between text-green-600 mb-2">
            <span>Discount</span>
            <span>10%</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>₹{finalcost}</span>
          </div>

          <div className="mt-5">
            <p className="text-sm text-gray-600 mb-1">Promo Code</p>

            <div className="flex">
              <input
                type="text"
                value={codevalue}
                onChange={(e) => { setcodevalue(e.target.value) }}
                placeholder="Enter promo code"
                className="border rounded-l-md px-3 py-2 w-full focus:outline-none focus:ring-1 focus:ring-green-500"
              />

              {!promocodeApplied && (
                <button
                  onClick={HandlePromo}
                  className="bg-green-500 text-white px-4 rounded-r-md hover:bg-green-600"
                >
                  Apply
                </button>
              )}

              {promocodeApplied && (
                <span className="px-4 py-2 bg-gray-300 text-gray-700 rounded-r-md">Applied</span>
              )}

            </div>
          </div>

          <button onClick={handlepayment
             
}
   className="w-full mt-6 bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600">
            Continue to Secure payment
          </button>

        </div>

      </div>
    </>
  );
}
export default Payment