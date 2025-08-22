function verifyUsercontroller(req, res){
    const user = req.user;
    console.log("user list => ",user)
    if (user){
        res.status(200).json({
            message: "User verified successfully",
        });}
    else {
        res.status(401).json({
            message : "User is not authenticated",
        });
    }
      

}
module.exports = verifyUsercontroller;