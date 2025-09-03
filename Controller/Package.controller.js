const { google } = require("googleapis");
const Package = require("../model/Package.model");
const asyncHandler = require("express-async-handler");
const fs = require("fs");

// Initialize YouTube client
const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

oauth2Client.setCredentials({
  access_token: process.env.GOOGLE_ACCESS_TOKEN,
  refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
});

const youtube = google.youtube({
  version: "v3",
  auth: oauth2Client,
});

// ✅ Create Package with Video Upload and Accommodations
const createPackage = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    featured,
    category,
    destination,
    status,
    inclusions,
    itinerary,
    price,
    duration,
    cars,
    hotels,
    meals,
  } = req.body;

  const images = req.files?.images
    ? req.files.images.map((file) => `/uploads/${file.filename}`)
    : [];

  const videoFile = req.files?.video ? req.files.video[0] : null;
  let youtubeVideoId = null;

  if (!name || !description || !price || !duration) {
    return res.status(400).json({ message: "Please fill all required fields" });
  }

  // ✅ Upload video to YouTube if provided
  if (videoFile) {
    const videoUpload = await youtube.videos.insert({
      part: ["snippet", "status"],
      requestBody: {
        snippet: {
          title: name,
          description: description,
        },
        status: {
          privacyStatus: "unlisted", // or "public"
        },
      },
      media: {
        body: fs.createReadStream(videoFile.path),
      },
    });

    youtubeVideoId = videoUpload.data.id;
    fs.unlinkSync(videoFile.path);
  }

  const newPackage = new Package({
    name,
    description,
    featured,
    category,
    destination,
    status,
    inclusions,
    itinerary,
    price,
    duration,
    image: images,
    video: youtubeVideoId
      ? `https://www.youtube.com/watch?v=${youtubeVideoId}`
      : null,
    cars: cars ? cars.split(",") : [],       // array of Car IDs
    hotels: hotels ? hotels.split(",") : [], // array of Hotel IDs
    meals: meals ? meals.split(",") : [],    // array of Meal IDs
  });

  await newPackage.save();

  res.status(201).json({
    message: "Package created successfully",
    package: newPackage,
  });
});

// ✅ Update Package with accommodations and video
const updatePackage = asyncHandler(async (req, res) => {
  const packageId = req.params.id;

  const {
    cars,
    hotels,
    meals,
    ...updateData
  } = req.body;

  if (cars) updateData.cars = cars.split(",");
  if (hotels) updateData.hotels = hotels.split(",");
  if (meals) updateData.meals = meals.split(",");

  const updatedPackage = await Package.findByIdAndUpdate(
    packageId,
    updateData,
    { new: true }
  );

  if (!updatedPackage) {
    return res.status(404).json({ message: "Package not found" });
  }

  res.status(200).json({
    message: "Package updated successfully",
    package: updatedPackage,
  });
});

// ✅ Get All Packages with populated accommodations
const getAllPackages = asyncHandler(async (req, res) => {
  const packages = await Package.find()
    .populate("cars")
    .populate("hotels")
    .populate("meals");

  res.status(200).json({
    message: "Packages retrieved successfully",
    packages,
  });
});

// ✅ Delete Package
const deletedPackage = asyncHandler(async (req, res) => {
  const packageId = req.params.id;
  await Package.findByIdAndDelete(packageId);
  res.status(200).json({ message: "Package deleted successfully" });
});

module.exports = {
  createPackage,
  updatePackage,
  getAllPackages,
  deletedPackage,
};
