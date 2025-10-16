import { useEffect, useState } from 'react';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { app } from '../firebase';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

export default function UpdateListing() {
  const { currentUser } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const params = useParams();
  const [files, setFiles] = useState([]);
  const [formData, setFormData] = useState({
    imageUrls: [],
    name: '',
    description: '',
    address: '',
    type: 'rent',
    bedrooms: 1,
    bathrooms: 1,
    regularPrice: 50,
    discountPrice: 0,
    offer: false,
    parking: false,
    furnished: false,
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [imageUploadError, setImageUploadError] = useState('');

  const USD_TO_PKR = 350;
  const convertToPKR = (usd) => Math.round(usd * USD_TO_PKR).toLocaleString('en-US');

  // Fetch existing listing
  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await fetch(`/api/listing/get/${params.listingId}`);
        const data = await res.json();
        if (data.success === false) return console.log(data.message);
        setFormData({
          ...formData,
          name: data.name,
          description: data.description,
          address: data.address,
          type: data.type,
          bedrooms: data.bedrooms,
          bathrooms: data.bathrooms,
          regularPrice: data.regularPrice,
          discountPrice: data.discountPrice,
          offer: data.offer,
          parking: data.parking,
          furnished: data.furnished,
          imageUrls: data.imageUrls || [],
        });
      } catch (err) {
        console.log(err);
      }
    };
    fetchListing();
    // eslint-disable-next-line
  }, [params.listingId]);

  // Upload image
  const storeImage = (file) =>
    new Promise((resolve, reject) => {
      const storage = getStorage(app);
      const fileName = new Date().getTime() + file.name;
      const storageRef = ref(storage, fileName);
      const uploadTask = uploadBytesResumable(storageRef, file);
      uploadTask.on(
        'state_changed',
        (snapshot) => console.log((snapshot.bytesTransferred / snapshot.totalBytes) * 100),
        reject,
        () => getDownloadURL(uploadTask.snapshot.ref).then(resolve)
      );
    });

  const handleImageSubmit = () => {
    if (files.length === 0) return;
    if (files.length + formData.imageUrls.length > 6) {
      setImageUploadError('You can only upload 6 images per listing');
      return;
    }
    setUploading(true);
    Promise.all(Array.from(files).map(storeImage))
      .then((urls) => {
        setFormData((prev) => ({ ...prev, imageUrls: prev.imageUrls.concat(urls) }));
        setUploading(false);
        setImageUploadError('');
      })
      .catch(() => {
        setImageUploadError('Image upload failed (2 MB max per image)');
        setUploading(false);
      });
  };

  const handleRemoveImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, i) => i !== index),
    }));
  };

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    if (['sale', 'rent'].includes(id)) return setFormData((prev) => ({ ...prev, type: id }));
    if (['offer', 'parking', 'furnished'].includes(id)) return setFormData((prev) => ({ ...prev, [id]: checked }));
    setFormData((prev) => ({ ...prev, [id]: type === 'number' ? +value : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.imageUrls.length < 1) return setError('You must upload at least one image');
    if (formData.discountPrice > formData.regularPrice) return setError('Discount must be lower than regular price');

    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/listing/update/${params.listingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userRef: currentUser._id }),
      });
      const data = await res.json();
      setLoading(false);
      if (!res.ok) return setError(data.message || 'Update failed');
      navigate(`/listing/${params.listingId}`);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <main className="p-3 max-w-4xl mx-auto">
      <h1 className="text-3xl font-semibold text-center my-7">Update Listing</h1>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        {/* Left form */}
        <div className="flex flex-col gap-4 flex-1">
          <input type="text" placeholder="Name" id="name" className="border p-3 rounded-lg" value={formData.name} onChange={handleChange} required />
          <textarea placeholder="Description" id="description" className="border p-3 rounded-lg" value={formData.description} onChange={handleChange} required />
          <input type="text" placeholder="Address" id="address" className="border p-3 rounded-lg" value={formData.address} onChange={handleChange} required />

          {/* Type & checkboxes */}
          <div className="flex gap-6 flex-wrap">
            {['sale', 'rent'].map((t) => (
              <div key={t} className="flex gap-2 items-center">
                <input type="checkbox" id={t} checked={formData.type === t} onChange={handleChange} />
                <span>{t === 'sale' ? 'Sell' : 'Rent'}</span>
              </div>
            ))}
            {['parking', 'furnished', 'offer'].map((chk) => (
              <div key={chk} className="flex gap-2 items-center">
                <input type="checkbox" id={chk} checked={formData[chk]} onChange={handleChange} />
                <span>{chk.charAt(0).toUpperCase() + chk.slice(1)}</span>
              </div>
            ))}
          </div>

          {/* Beds, baths, price */}
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <input type="number" id="bedrooms" min="1" max="10" value={formData.bedrooms} onChange={handleChange} />
              <p>Beds</p>
            </div>
            <div className="flex items-center gap-2">
              <input type="number" id="bathrooms" min="1" max="10" value={formData.bathrooms} onChange={handleChange} />
              <p>Baths</p>
            </div>
            <div className="flex items-center gap-2">
              <input type="number" id="regularPrice" min="50" value={formData.regularPrice} onChange={handleChange} />
              <div className="flex flex-col items-center">
                <p>Regular price</p>
                <span className="text-green-700 font-semibold">PKR: {convertToPKR(formData.regularPrice)}</span>
              </div>
            </div>
            {formData.offer && (
              <div className="flex items-center gap-2">
                <input type="number" id="discountPrice" min="0" value={formData.discountPrice} onChange={handleChange} />
                <div className="flex flex-col items-center">
                  <p>Discounted price</p>
                  <span className="text-green-700 font-semibold">PKR: {convertToPKR(formData.discountPrice)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Images */}
        <div className="flex flex-col flex-1 gap-4">
          <p className="font-semibold">Images: <span className="text-gray-600">(max 6)</span></p>
          <div className="flex gap-4">
            <input type="file" multiple accept="image/*" onChange={(e) => setFiles(e.target.files)} className="p-3 border rounded w-full" />
            <button type="button" onClick={handleImageSubmit} disabled={uploading} className="p-3 text-green-700 border rounded uppercase">{uploading ? 'Uploading...' : 'Upload'}</button>
          </div>
          {imageUploadError && <p className="text-red-700 text-sm">{imageUploadError}</p>}
          {formData.imageUrls.map((url, i) => (
            <div key={i} className="flex justify-between p-3 border items-center">
              <img src={url} alt="listing" className="w-20 h-20 object-contain rounded-lg" />
              <button type="button" onClick={() => handleRemoveImage(i)} className="p-3 text-red-700 rounded uppercase hover:opacity-75">Delete</button>
            </div>
          ))}
          <button type="submit" disabled={loading || uploading} className="p-3 bg-slate-700 text-white rounded uppercase">{loading ? 'Updating...' : 'Update Listing'}</button>
          {error && <p className="text-red-700 text-sm">{error}</p>}
        </div>
      </form>
    </main>
  );
}
