import mongoose, { Types } from "mongoose";

const bookSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    publishedYear:{
        type:Number,
        required:true
    }
},
  {timestamps:true}
)

export const Book = mongoose.model('Cat', bookSchema);

//this is bookModel or let say database for books