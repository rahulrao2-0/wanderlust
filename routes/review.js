const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const router = express.Router({mergeParams:true});
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema,reviewSchema} = require("../schema.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

const reviewController = require("../controllers/review.js")


const validateReview = (req,res,next)=>{
    let {error} =reviewSchema.validate(req.body);
        if(error){
            let errMsg = error.details.map((el)=>el.message).join(",");
            throw new ExpressError(400,errMsg); 
        }

        next();

}
// Reviews
//Post route

router.post(
  "/",
  validateReview,
  wrapAsync(reviewController.createReview)
);


// Delete Reivew Route

router.delete("/:reviewId",wrapAsync(reviewController.deleteReview))

module.exports = router;