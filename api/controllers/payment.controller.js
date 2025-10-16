import Listing from '../models/listing.model.js';

// Simulate checkout session creation
export const createCheckoutSession = async (req, res) => {
  try {
    const { listingId } = req.body;

    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ success: false, message: 'Listing not found' });

    // Placeholder URL for success page
    const sessionUrl = `/payment-success/${listingId}`;
    res.status(200).json({ success: true, url: sessionUrl });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Mark listing as paid
export const payListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ success: false, message: 'Listing not found' });

    listing.isPaid = true;
    await listing.save();

    res.status(200).json({ success: true, message: 'Payment successful', listing });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
