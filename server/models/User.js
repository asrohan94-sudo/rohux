import mongoose from "mongoose"


const UserSchema = mongoose.Schema({
    _id : {type:String, require:true},
     username : {type:String, require:true},
      email : {type:String, require:true},
       images : {type:String, require:true},
        role : {type:String, enun:["user","hotelOwner"],default:"user"},
         recentSearchCitise : [{type:String, require:true}],
},{timestamps:true}
)


const User = mongoose.model("User",UserSchema)

export default User