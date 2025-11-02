import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const videoSchema = new Schema({
    videos: {
        url: { type: String },
        public_id: { type: String }
    },

    thumbnail: {
        url: { type: String },
        public_id: { type: String }
    },

    owner : {
        type : mongoose.Types.ObjectId,
        ref: "User"
    },

    title : String,
    description : String,
    duration : Number,
    views : { type: Number, default: 0 },
    isPublished : { type : Boolean , default : false}

},{timestamps: true})

videoSchema.plugin(mongooseAggregatePaginate);

export const Video = mongoose.model("Video", videoSchema)