const { mongoose } = require("mongoose");

const optionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: String

});

const Options = mongoose.model("Options", optionSchema);
module.exports = Options;