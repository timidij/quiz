import gethash from "../util/getPasswordHash.js"
import Users from "../model/userModel.js"


const UserRegister = async (req, res)=>{
    const {username, password, name, role} = await req.body
    if(!username || !password) return res.status(401).json({"message": "username and password required"})
        try {
            const hashedPassword = await gethash(password)
            // res.status(201).json({"message":`username ${username} and password ${hashedPassword}`})
            const user = {
                username:username,
                password:hashedPassword,
                role:role,
                name:name
            }
            const duplicate = await Users.findOne({username})
            
            if(duplicate){
                return res.status(202).json({"message":"username already exist"})
            }
          const member = await Users.create(user)
           
           console.log("successful", member)
           res.status(201).json({"success":"user added"})
           
        } catch (error) {

            res.status(401).json({"message":error.message})
        }

    

}

export default UserRegister