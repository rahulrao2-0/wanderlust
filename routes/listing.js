const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const router = express.Router();
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema,reviewSchema} = require("../schema.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner}= require("../middleware.js");


const listingController = require("../controllers/listings.js")

const multer  = require('multer')

const {storage} = require("../cloudConfig.js")
const upload = multer({storage })

const validateListing = (req,res,next)=>{
    let {error} =listingSchema.validate(req.body);
        if(error){
            let errMsg = error.details.map((el)=>el.message).join(",");
            throw new ExpressError(400,errMsg); 
        }

        next();

}





// index route
router.get("/", 
    wrapAsync(listingController.index)
)
//search route
router.get("/recomend",listingController.recomendedListing)
router.get("/search",listingController.searchListing)

//Privacy & terms route
router.get("/privacy",listingController.privacy)
router.get("/terms",listingController.terms)
//New Route 
router.get("/new",
    validateListing,
    isLoggedIn,
    wrapAsync(listingController.renderNewFoam))
// Show route
router.get("/:id",
    validateListing,
    wrapAsync(listingController.showListing))

//create route 

router.post("/",
    upload.single('listing[image]'),
    isLoggedIn,validateListing,
    wrapAsync(listingController.createListing))


//Edit route
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.editListing));

//update route
router.put("/:id",
     upload.single('listing[image]'),
    validateListing,
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.updateListing)
);


//Delete Route
router.delete("/:id",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.deleteListing));




module.exports= router;