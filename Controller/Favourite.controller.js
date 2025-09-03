const Favourite=require("../model/Faviourite.model")
const asyncHandler = require("express-async-handler");
const createFavourite = asyncHandler(async (req, res) => {
    const { userId, relatedId, relatedModel } = req.body;
    const newFavourite = await Favourite.create({
        userId,
        relatedId,
        relatedModel,
    });
    res.status(201).json({ message: "Favourite created successfully", favourite: newFavourite });
});
const getFavourites = asyncHandler(async (req, res) => {
    const { userId } = req.params;
    const favourites = await Favourite.find({ userId }).populate("relatedId");
    res.status(200).json(favourites);
});
const deleteFavourite = asyncHandler(async (req, res) => {
    const { userId, relatedId } = req.params;
    const deletedFavourite = await Favourite.findOneAndDelete({
        userId,
        relatedId,
    });
    if (!deletedFavourite) return res.status(404).json({ message: "Favourite not found" });
    res.status(200).json({ message: "Favourite deleted successfully" });
});
module.exports={
    createFavourite,
    getFavourites,
    deleteFavourite
}