const router = require("express").Router();
const GameList = require("../models/GamesList.model");

router.get("/", async (req, res, next) => {
  try {
    const games = await GameList.find({})
      .select("gameId gameTitle gameGenre gamePlatform releaseDate image")
      .sort({ gameTitle: 1 });

    return res.status(200).json({ games });
  } catch (error) {
    return next(error);
  }
});

router.get("/:gameId", async (req, res, next) => {
  const gameId = Number(req.params.gameId);

  if (!Number.isInteger(gameId) || gameId < 1) {
    return res.status(400).json({ message: "Invalid game ID" });
  }

  try {
    const game = await GameList.findOne({ gameId }).select(
      "gameId gameTitle gameGenre gamePlatform releaseDate image"
    );

    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    return res.status(200).json({ game });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
