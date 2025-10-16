import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

export default function TenantDashboard() {
  const { currentUser } = useSelector((state) => state.user);
  const [rentedProperties, setRentedProperties] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRentedProperties = async () => {
      setLoading(true);
      const res = await fetch(`/api/tenant/rentals/${currentUser._id}`);
      const data = await res.json();
      if (data.success) setRentedProperties(data.rentals);
      setLoading(false);
    };
    fetchRentedProperties();
  }, [currentUser._id]);

  const handlePayRent = async (rentalId) => {
    try {
      const res = await fetch(`/api/rent/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rentalId }),
      });
      const data = await res.json();
      if (!data.success) return alert(data.message);
      alert('Rent paid successfully!');
      setRentedProperties((prev) =>
        prev.map((r) => (r._id === rentalId ? { ...r, paid: true } : r))
      );
    } catch (err) {
      alert('Error paying rent: ' + err.message);
    }
  };

  return (
    <div className='p-4 max-w-4xl mx-auto mt-20'>
      <h1 className='text-3xl font-semibold mb-6'>Tenant Dashboard</h1>
      {loading ? (
        <p>Loading...</p>
      ) : rentedProperties.length === 0 ? (
        <p>You have no rented properties.</p>
      ) : (
        <div className='flex flex-col gap-4'>
          {rentedProperties.map((rental) => (
            <div
              key={rental._id}
              className='border p-3 rounded-lg flex justify-between items-center'
            >
              <p>{rental.propertyName}</p>
              <p>Rent: ${rental.amount}</p>
              <button
                onClick={() => handlePayRent(rental._id)}
                className={`p-2 rounded ${
                  rental.paid ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-700 text-white'
                }`}
                disabled={rental.paid}
              >
                {rental.paid ? 'Paid' : 'Pay Rent'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
