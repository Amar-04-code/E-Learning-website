import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { DataContext } from "./Courses";

function Paymentsubscriptions() {

    const { Loggedname } = useContext(DataContext);
    const [details, setdetails] = useState([]);

    useEffect(() => {

        axios
            .get(`http://localhost:3005/totalpayments?Name=${Loggedname}`)
            .then(res => setdetails(res.data))
            .catch(err => console.log(err));

    }, [Loggedname]);

    return (
        <>
            <div className="min-h-screen bg-gray-100 p-6">

                <h1 className="text-2xl font-bold mb-6 text-center">
                    Payment Subscriptions
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {details.map((payment, index) => (

                        <div
                            key={index}
                            className="bg-white shadow-lg rounded-xl p-5 border hover:shadow-2xl transition"
                        >

                            <h2 className="text-lg font-semibold mb-2">
                                User: {payment.Name}
                            </h2>

                            <p className="text-gray-600 mb-1">
                                Total Amount: ₹{payment.totalAmount}
                            </p>

                            <p className="text-gray-500 text-sm mb-3">
                                Payment Date: {payment.paymentDate}
                            </p>

                            <div className="border-t pt-2">
                                <p className="font-medium mb-2">Courses:</p>

                                {payment.courses?.map((course, i) => (
                                    <p key={i} className="text-sm text-gray-700">
                                        • {course.name}
                                    </p>
                                ))}

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </>
    );
}

export default Paymentsubscriptions;