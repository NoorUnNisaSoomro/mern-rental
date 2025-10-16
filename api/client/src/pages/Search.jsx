import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ListingItem from '../components/ListingItem';

export default function Search() {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarData, setSidebarData] = useState({
    searchTerm: '',
    type: 'all',
    parking: false,
    furnished: false,
    offer: false,
    sort: 'created_at',
    order: 'desc',
  });

  const [loading, setLoading] = useState(false);
  const [listings, setListings] = useState([]);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);

    const searchTermFromUrl = urlParams.get('searchTerm');
    const typeFromUrl = urlParams.get('type');
    const parkingFromUrl = urlParams.get('parking');
    const furnishedFromUrl = urlParams.get('furnished');
    const offerFromUrl = urlParams.get('offer');
    const sortFromUrl = urlParams.get('sort');
    const orderFromUrl = urlParams.get('order');

    setSidebarData({
      searchTerm: searchTermFromUrl || '',
      type: typeFromUrl || 'all',
      parking: parkingFromUrl === 'true',
      furnished: furnishedFromUrl === 'true',
      offer: offerFromUrl === 'true',
      sort: sortFromUrl || 'created_at',
      order: orderFromUrl || 'desc',
    });

    const fetchListings = async () => {
      setLoading(true);
      setShowMore(false);

      const searchQuery = urlParams.toString();
      const res = await fetch(`/api/listing/get?${searchQuery}`);
      const data = await res.json();

      setShowMore(data.length > 8);
      setListings(data);
      setLoading(false);
    };

    fetchListings();
  }, [location.search]);

  const handleChange = (e) => {
    const { id, value, checked } = e.target;

    if (['all', 'rent', 'sale'].includes(id)) {
      setSidebarData({ ...sidebarData, type: id });
    } else if (id === 'searchTerm') {
      setSidebarData({ ...sidebarData, searchTerm: value });
    } else if (['parking', 'furnished', 'offer'].includes(id)) {
      setSidebarData({ ...sidebarData, [id]: checked });
    } else if (id === 'sort_order') {
      const [sort, order] = value.split('_');
      setSidebarData({ ...sidebarData, sort, order });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams();

    Object.entries(sidebarData).forEach(([key, val]) => {
      urlParams.set(key, val);
    });

    navigate(`/search?${urlParams.toString()}`);
  };

  const onShowMoreClick = async () => {
    const startIndex = listings.length;
    const urlParams = new URLSearchParams(location.search);
    urlParams.set('startIndex', startIndex);

    const res = await fetch(`/api/listing/get?${urlParams.toString()}`);
    const data = await res.json();

    setShowMore(data.length >= 9);
    setListings((prev) => [...prev, ...data]);
  };

  return (
    <div className='flex flex-col md:flex-row mt-[100px]'>
      {/* Sidebar */}
      <div className='p-6 border-b md:border-r bg-gray-50 w-full md:w-80'>
        <form
          onSubmit={handleSubmit}
          className='flex flex-col gap-6 bg-white shadow-md p-5 rounded-2xl'
        >
          {/* Search Term */}
          <div>
            <label className='font-semibold block mb-2'>Search Term</label>
            <input
              type='text'
              id='searchTerm'
              placeholder='Search...'
              className='border rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-slate-500'
              value={sidebarData.searchTerm}
              onChange={handleChange}
            />
          </div>

          {/* Type */}
          <div>
            <label className='font-semibold block mb-2'>Type</label>
            <div className='flex flex-wrap gap-3'>
              {['all', 'rent', 'sale', 'offer'].map((item) => (
                <label key={item} className='flex items-center gap-2'>
                  <input
                    type='checkbox'
                    id={item}
                    className='w-5 h-5'
                    onChange={handleChange}
                    checked={
                      item === 'all'
                        ? sidebarData.type === 'all'
                        : item === 'rent'
                        ? sidebarData.type === 'rent'
                        : item === 'sale'
                        ? sidebarData.type === 'sale'
                        : sidebarData.offer
                    }
                  />
                  <span className='capitalize'>
                    {item === 'all' ? 'Rent & Sale' : item}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <label className='font-semibold block mb-2'>Amenities</label>
            <div className='flex gap-4'>
              <label className='flex items-center gap-2'>
                <input
                  type='checkbox'
                  id='parking'
                  className='w-5 h-5'
                  onChange={handleChange}
                  checked={sidebarData.parking}
                />
                <span>Parking</span>
              </label>
              <label className='flex items-center gap-2'>
                <input
                  type='checkbox'
                  id='furnished'
                  className='w-5 h-5'
                  onChange={handleChange}
                  checked={sidebarData.furnished}
                />
                <span>Furnished</span>
              </label>
            </div>
          </div>

          {/* Sort */}
          <div>
            <label className='font-semibold block mb-2'>Sort</label>
            <select
              onChange={handleChange}
              defaultValue='created_at_desc'
              id='sort_order'
              className='border rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-slate-500'
            >
              <option value='regularPrice_desc'>Price: High to Low</option>
              <option value='regularPrice_asc'>Price: Low to High</option>
              <option value='created_at_desc'>Latest</option>
              <option value='created_at_asc'>Oldest</option>
            </select>
          </div>

          <button className='bg-slate-700 text-white py-3 rounded-lg font-semibold uppercase hover:bg-slate-800 transition'>
            Search
          </button>
        </form>
      </div>

      {/* Listings */}
      <div className='flex-1 p-6'>
        <h1 className='text-3xl font-semibold text-slate-700 border-b pb-3 mb-6'>
          Listing Results
        </h1>

        <div className='flex flex-wrap gap-5 justify-center'>
          {loading && (
            <p className='text-xl text-slate-700 text-center w-full'>Loading...</p>
          )}

          {!loading && listings.length === 0 && (
            <p className='text-xl text-slate-700 text-center w-full'>
              No listings found!
            </p>
          )}

          {!loading &&
            listings.map((listing) => <ListingItem key={listing._id} listing={listing} />)}
        </div>

        {showMore && (
          <div className='flex justify-center mt-6'>
            <button
              onClick={onShowMoreClick}
              className='text-green-700 hover:underline text-lg font-medium'
            >
              Show More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
