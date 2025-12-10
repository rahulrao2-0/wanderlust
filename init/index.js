const mongoose = require("mongoose");
const initData = require("./data.js");

const  Listing = require("../models/listing.js");


async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust')
}
main().then(()=>{
    console.log("connection successful")
}).catch((err)=>{
    console.log(err);
})

const initDB = async ()=>{
    await Listing.deleteMany({});
    const updatedData = initData.data.map((obj) => ({
        ...obj,
        owner: "692c02f39f1acf0d76aabf12"
    }));
    await Listing.insertMany(updatedData);
    console.log("data was initalized");
}


initDB();