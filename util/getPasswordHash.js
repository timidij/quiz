import bcrypt from "bcrypt"

const gethash = async (password) =>{
   return await bcrypt.hash(password, 10)
}


 
export default gethash