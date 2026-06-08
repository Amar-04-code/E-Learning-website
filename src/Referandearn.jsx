import { useContext } from "react";
import { DataContext } from "./Courses";

function Referandearn() {

  const { Loggedname } = useContext(DataContext);
 
const num = Math.floor(Math.random() * 100) + 1;
  const referralLink = `https://edutech.com/referral/${Loggedname}/${num}`;

  return (
    <>
      <div className="text-center mt-10">
        <h1 className="text-2xl font-bold">Refer & Earn</h1>
        <p className="text-gray-600 mt-2">
          Invite your friends and earn rewards when they join using your referral link.
        </p>
      </div>

      <div className="bg-white shadow-md p-6 rounded-lg w-[400px] mx-auto mt-6 text-center">
        
        <h2 className="font-semibold mb-3">Your Referral Link</h2>

        <p className="text-blue-600 break-all">
          {referralLink}
        </p>

        <p className="text-sm text-gray-500 mt-3">
          Share this link with your friends. When they sign up using your link,
          you both will receive exciting rewards.
        </p>

      </div>
    </>
  );
}

export default Referandearn;