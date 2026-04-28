import mongoose, { Schema }  from "mongoose";

const Item = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    price: { type: Number, required: true, trim: true, min: 0 },
    description: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true, trim: true, default: '' },
    brandName: { type: String, required: true, trim: true },
  }, {timestamps: true}
);

export default mongoose.model('Item', Item);