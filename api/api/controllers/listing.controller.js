import Listing from '../models/listing.model.js';
import { errorHandler } from '../utils/error.js';

// Create Listing
export const createListing = async (req, res, next) => {
  try {
    const listing = await Listing.create(req.body);
    return res.status(201).json(listing);
  } catch (error) {
    next(error);
  }
};

// Delete Listing
export const deleteListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return next(errorHandler(404, 'Listing not found!'));

    if (req.user.id !== listing.userRef.toString())
      return next(errorHandler(401, 'You can only delete your own listings!'));

    await Listing.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Listing has been deleted!' });
  } catch (error) {
    next(error);
  }
};

// Update Listing
export const updateListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return next(errorHandler(404, 'Listing not found!'));

    if (req.user.id !== listing.userRef.toString())
      return next(errorHandler(401, 'You can only update your own listings!'));

    // Merge new data with existing listing
    const updatedData = {
      name: req.body.name ?? listing.name,
      description: req.body.description ?? listing.description,
      address: req.body.address ?? listing.address,
      type: req.body.type ?? listing.type,
      bedrooms: req.body.bedrooms ?? listing.bedrooms,
      bathrooms: req.body.bathrooms ?? listing.bathrooms,
      regularPrice: req.body.regularPrice ?? listing.regularPrice,
      discountPrice: req.body.discountPrice ?? listing.discountPrice,
      offer: req.body.offer ?? listing.offer,
      parking: req.body.parking ?? listing.parking,
      furnished: req.body.furnished ?? listing.furnished,
      imageUrls:
        req.body.imageUrls && req.body.imageUrls.length > 0
          ? req.body.imageUrls
          : listing.imageUrls,
    };

    const updatedListing = await Listing.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    return res.status(200).json(updatedListing);
  } catch (error) {
    next(error);
  }
};

// Get single listing
export const getListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return next(errorHandler(404, 'Listing not found!'));
    res.status(200).json(listing);
  } catch (error) {
    next(error);
  }
};

// Get multiple listings
export const getListings = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 9;
    const startIndex = parseInt(req.query.startIndex) || 0;
    const offer = req.query.offer === 'true' ? true : { $in: [true, false] };
    const furnished = req.query.furnished === 'true' ? true : { $in: [true, false] };
    const parking = req.query.parking === 'true' ? true : { $in: [true, false] };
    const type = req.query.type && req.query.type !== 'all' ? req.query.type : { $in: ['sale', 'rent'] };
    const searchTerm = req.query.searchTerm || '';
    const sort = req.query.sort || 'createdAt';
    const order = req.query.order === 'asc' ? 1 : -1;

    const listings = await Listing.find({
      name: { $regex: searchTerm, $options: 'i' },
      offer,
      furnished,
      parking,
      type,
    })
      .sort({ [sort]: order })
      .limit(limit)
      .skip(startIndex);

    res.status(200).json(listings);
  } catch (error) {
    next(error);
  }
};
