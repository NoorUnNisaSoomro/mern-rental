import { useState } from "react";

export default function PaymentPage({ listing, landlord }) {
  const [amount, setAmount] = useState(listing?.rent || "");
  const [method, setMethod] = useState("card");

  const handlePayment = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: listing.userRef, // tenant user id
          landlordId: landlord._id,  // landlord user id
          listingId: listing._id,    // property id
          amount,
          paymentMethod: method,
        }),
      });

      const data = await res.json();
      if (data.success) {
        alert("✅ Rent payment recorded successfully!");
      } else {
        alert("❌ Payment failed. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ Something went wrong.");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white mt-20 p-6 rounded-2xl shadow-xl border border-gray-200">
      <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
        Rent Payment
      </h2>
      <form onSubmit={handlePayment} className="flex flex-col gap-4">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter rent amount"
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="border p-3 rounded-lg"
        >
          <option value="card">💳 Card</option>
          <option value="bank">🏦 Bank Transfer</option>
          <option value="wallet">📱 Wallet</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all"
        >
          Pay Rent
        </button>
      </form>
    </div>
  );
}
