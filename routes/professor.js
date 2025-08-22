var express = require('express');
var router = express.Router();



router.get('/', function(req, res, next) {
   res.json({
    name: "Sudip",
    college: "Islington College",
    tech: ["JavaScript","Express", "React"]
  });
});


module.exports = router;
