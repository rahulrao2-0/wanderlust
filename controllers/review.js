const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async (req, res) => {
    const { id } = req.params;
    // console.log(currentUser);
    const listing = await Listing.findById(id);
    const review = new Review(req.body.review);
    console.log(review);

    listing.reviews.push(review);

    await review.save();
    await listing.save();
    req.flash("success"," New Review Created ");
    res.redirect(`/listings/${id}`);
  }

module.exports.deleteReview=async(req,res)=>{
    let {id,reviewId} = req.params;
    await Listing.findByIdAndUpdate(id ,{$pull:{reviews: reviewId}})
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted ");
    res.redirect(`/listings/${id}`)
}  