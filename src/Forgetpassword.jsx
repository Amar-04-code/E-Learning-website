import { useState } from "react";

function Forgetpassword() {
  const [submit, setsubmit] = useState(false);

  function handleonsubmit() {
    setsubmit(true);
    alert("Request Submitted successfully");
  }

  return (
    <>
      <div className="text-center mt-10">
        <h1 className="text-2xl font-bold">Forget Password</h1>
      </div>

      <div className="bg-white flex flex-col items-center gap-4 mt-6">
        <form onSubmit={handleonsubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Enter your Mail  ID"
          className="border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
        </form>
      </div>
    </>
  );
}

export default Forgetpassword;