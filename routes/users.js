var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get('/myname', function(req, res, next) {
  //res.send('My name is Roman Rai');
  res.json({
  name: "Sudip",
  city: "Kathmandu",
  country: "Nepal",
  area: ["Budanilkantha", "Okhaldhunga", "Delhi"]
  });
});


module.exports = router;
