
import mongoose,{ model, models, Schema } from "mongoose";

const PropertySchema = new Schema({
    name: {type: String, required: true},
    valor: {type: Number, required:true},
    image: {type: String, required:true}
});

const Property = models.Property || model("Property", PropertySchema);
export default Property;
