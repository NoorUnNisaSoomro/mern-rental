import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function LandlordDashboard() {
  const { currentUser } = useSelector((state) => state.user);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      const res = await fetch(`/api/landlord/properties/${currentUser._id}`);
      const data = await res.json();
      if (data.success) setProperties(data.properties);
      setLoading(false);
    };
    fetchProperties();
  }, [currentUser._id]);

  return (
    <div className='p-4 max-w-4xl mx-auto mt-20'>
      <h1 className='text-3xl font-semibold mb-6'>Landlord Dashboard</h1>
      {loading ? (
        <p>Loading...</p>
      ) : properties.length === 0 ? (
        <p>You have no listed properties.</p>
      ) : (
        <div className='flex flex-col gap-4'>
          {properties.map((property) => (
            <div
              key={property._id}
              className='border p-3 rounded-lg flex justify-between items-center'
            >
              <Link
                to={`/listing/${property._id}`}
                className='font-semibold hover:underline'
              >
                {property.name}
              </Link>
              <p>Rent: ${property.regularPrice}</p>
              <p>Payments Collected: ${property.collectedAmount || 0}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
