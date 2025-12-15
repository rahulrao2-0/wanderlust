const mongoose = require("mongoose");
const review = require("./review");
const Schema = mongoose.Schema;
const Review = require("./review.js")
const listingSchema = new Schema ({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
    },
    image: {
    url:String,
    filename:String
   },

  price:{
    type:Number,
    default:0,
  },
    location:{
        type:String,
        required:true,
    },
    country:{
        type:String,
        required:true,
    },
    reviews:[
      {
        type: Schema.Types.ObjectId,
        ref:"Review"
      }
    ],
    owner:{
      type:Schema.Types.ObjectId,
      ref:"User",
    },
    tags:
      {
        type:[String],

      }
    
})

listingSchema.post("findOneAndDelete",async(listing)=>{
   if (listing){
    await Review.deleteMany({_id:{$in:listing.reviews}});
   }
})

const Listing = mongoose.model("Listing",listingSchema);

module.exports= Listing;
