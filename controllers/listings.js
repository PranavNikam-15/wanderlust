const Listing = require('../models/listing');
const fetch = global.fetch;
require('dotenv').config();

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render('listings/index.ejs', {allListings});
}

module.exports.renderNewForm = (req, res) => {
    res.render('listings/new.ejs');
}

module.exports.showListing = async (req, res, next)=>{
    let { id } = req.params;
    const listing = await Listing.findById(id)
    .populate({ 
        path :"reviews",
        populate : {
            path : "author",
        },
    })
    .populate("owner");

    if(!listing){
        req.flash('error', "Listing you requested for does not exist!");
        return res.redirect('/listings');
    }
    res.render('listings/show.ejs', {listing});
}

module.exports.createListing = async(req, res, next)=>{
    // let {title, description, image, price, location, country } = req.body.listing
    let { path : url , filename } = req.file;
    let newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url, filename};

    const location = newListing.location + ", " + newListing.country;
    const apiKey = process.env.MAP_TOKEN; // your Geoapify key
    const locationURL  = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(location)}&apiKey=${apiKey}`;
    const response = await fetch(locationURL);
    const data = await response.json();
    if (data.features.length > 0) {
       newListing.coordinates = data.features[0].geometry.coordinates; // [lng, lat]
    }
    await newListing.save();   
    req.flash('success', "New listing created!");
    res.redirect('/listings');
}

module.exports.rederEditForm = async (req, res, next)=>{
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash('error', "Listing you requested for does not exist!");
        return res.redirect('/listings');
    }

    let originalUrl = listing.image.url;
    originalUrl = originalUrl.replace('/upload', '/upload/w_250');
    res.render('listings/edit', {listing, originalUrl});
}

module.exports.updateListing = async (req, res, next)=>{
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});
    
    if(req.file){
        let { path : url , filename } = req.file;
        listing.image = {url, filename};
        await listing.save();
    }

    if(req.body.listing.location){
        const location = req.body.listing.location + ", " + req.body.listing.country;
        const apiKey = process.env.MAP_TOKEN;
        const locationURL  = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(location)}&apiKey=${apiKey}`;
        const response = await fetch(locationURL);
        const data = await response.json();
        if (data.features.length > 0) {
            listing.coordinates = data.features[0].geometry.coordinates;
        }
        await listing.save();
    }
    
    req.flash('success', "listing updated!");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing = async (req, res, next)=>{
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash('success', "listing deleted!");
    res.redirect('/listings');
}