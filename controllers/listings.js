const Listing = require("../models/listing");


module.exports.recomendedListing = async(req,res)=>{
    const category = req.query.tag; 
    // console.log(category);
    let resultListing = await Listing.find({tags:category});
    if(!resultListing || resultListing.length===0){
        req.flash("error","Requested Listing Not available!")
        return res.redirect("/listings");
    }
    res.render("listings/recomendedListing.ejs",{resultListing , category});
}
module.exports.searchListing=async(req,res)=>{
    let searchedListing = req.query.listingName;
    searchedListing= searchedListing.toLocaleLowerCase();
    let resultListing =await Listing.find({title: { $regex: searchedListing, $options: "i" }})
    if(resultListing && resultListing.length>0){
        res.render("listings/searchedListing.ejs",{resultListing});
    }else{
        req.flash("error","Listing not Found");
        res.redirect("/listings");
    }  
}

module.exports.index=async(req,res)=>{
    const allListings = await Listing.find({});
    res.render("listings/index.ejs",{allListings})
}

module.exports.renderNewFoam =async(req,res)=>{
    res.render("listings/new.ejs");
}

module.exports.showListing =async(req,res)=>{
    const {id} = req.params;
    const listing = await Listing.findById(id).populate("reviews").populate("owner");
    // console.log(listing);
    if(!listing){
        req.flash("error","Listing you requested does'nt exist!")
        return res.redirect("/listings")
    }   
    console.log(listing);
    res.render("listings/show.ejs",{listing});
}

module.exports.createListing =async(req,res,next)=>{
        let url=req.file.path;
        let filename = req.file.filename;
        const newListing =new Listing(req.body.listing);
        console.log(req.body.listing);
        newListing.owner = req.user._id;
        newListing.image={url,filename};
        await newListing.save();
        req.flash("success","New listing Created");
        res.redirect("/listings");
    
}

module.exports.editListing =async(req,res)=>{
    const {id} = req.params;
    const listing =  await Listing.findById(id);
    // console.log(listing);
    if(!listing){
        req. flash("error","Listing you requested does'nt exist!")
        return res.redirect("/listings")
    }   

    let originalImageUrl =listing.image.url;
   originalImageUrl= originalImageUrl.replace("/upload","/upload/h_300,w_250");
    res.render("listings/edit.ejs",{listing,originalImageUrl})
}

module.exports.updateListing = async (req, res) => {

        if (!req.body.listing) {
            throw new ExpressError("400", "Send valid data for listing");
        }

        let { id } = req.params;

        // FIXED: add await
        await Listing.findById(id);

        
        let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
        
        if(typeof req.file !=="undefined"){
        let url=req.file.path;
        let filename = req.file.filename;
        listing.image={url,filename};
        await listing.save();
        }
        req.flash("success", "Listing Updated");
        res.redirect(`/listings/${id}`);
    }


module.exports.deleteListing =async(req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing Deleted ");
    res.redirect("/listings")
}  

module.exports.privacy=async(req,res)=>{
    res.render("listings/privacy.ejs")
}
module.exports.terms=async(req,res)=>{
    res.render("listings/terms.ejs")
}