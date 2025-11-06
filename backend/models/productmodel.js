const mongoose =require('mongoose')

const reviewSchema = mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    rating:{
        type:Number,
        required:true
    },
    comment:{
        type:String,
        required:true
    }
},{
    timestamps:true
})

const bookSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    title:{
        type:String,
    },
    author:{
        type:String,
        required:true
    },
    publisher:{
        type:String,
        required:true
    },
    published_date:{
        type:String,
        required:true
    },
    genre:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    reviews:[reviewSchema],
    isbn:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        required:true
    },
    tot:{
        type:Number,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    Stock:{
        type:Number,
        required:true
    },
    cover_image:{
        type:String,
        required:true
    },
})

const Book = mongoose.model("Book",bookSchema);
module.exports=Book;
