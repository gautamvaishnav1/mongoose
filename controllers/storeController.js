const favoriteHome = require("../models/favorite");
const Home = require("../models/homes");

exports.getHome = (req, res) => {
  Home.find()
    .then((registerHomes) =>
      res.render("./store/Home", {
        currPage: "home",
        pageTitle: "home",
        registerHomes: registerHomes,
      })
    )
    .catch((err) => {
      res.redirect("/");
    });
};

exports.getBooking = (req, res) => {
  Home.find()
    .then((registerHomes) => {
      res.render("store/booking", {
        currPage: "booking",
        pageTitle: "booking",
        registerHomes: registerHomes,
      });
    })
    .catch((err) => {
      console.log(err);
      res.redirect("/");
    });
};

exports.getIndex = (req, res) => {
  Home.find()
    .then((registerHomes) => {
      res.render("store/index", {
        currPage: "index",
        pageTitle: "index",
        registerHomes: registerHomes,
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.getID = (req, res) => {
  const homeId = req.params.homeId;
  Home.findById(homeId)
    .then((home) => {
      if (!home) {
        return res.redirect("/");
      } else {
        res.render("store/homeDetails", {
          currPage: "home" + homeId,
          pageTitle: "home" + homeId,
          home: home,
        });
      }
    })
    .catch((err) => {
      console.log(err);
    });
};

//Favorites home Logic

exports.postFavorites = (req, res) => {
  const homeId = req.body.id;
  favoriteHome
    .findOne({ homeId })
    .then((exist) => {
      if (exist) {
        return null;
      }

      const fav = new favoriteHome({ homeId });
      return fav.save();
    })
    .then((result) => {
      if (!result) {
        return res.redirect("/favorites");
      }
      res.redirect("/favorites");
    })
    .catch((err) => {
      console.log(err, "while adding favorite err");
      return res.redirect("/favorites");
    });
};

exports.getFavorites = (req, res) => {
  favoriteHome
    .find()
    .populate("homeId")
    .then((favorites) => {
      res.render("store/favorite-list", {
        currPage: "favorites",
        pageTitle: "favorites",
        favorites: favorites,
      });
    })
    .catch((err) => {
      console.log("when find home get error", err);
      return res.redirect("/");
    });
};

exports.removeFavHome = (req, res) => {
  const homeId = req.params.homeId;
  favoriteHome
    .deleteOne({ homeId })
    .then(() => {
      return res.redirect("/favorites");
    })
    .catch((err) => {
      console.log("removing data while error");
      return res.redirect("/favorites");
    });
};
