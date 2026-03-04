import TryCatch from "../middlewares/TryCatch.js";
import sanitize from "mongo-sanitize"
import User from "../models/userModels.js"

export const resisterUser = TryCatch(async (req, res) => {
    const { name, email, password } = sanitize(req.body);
    
    // Here you would typically add logic to save the user to a database
     const user = await User.create({
         name,
         email,
         password
     });
     console.log(user);
     res.json({
        message: "User registered successfully",
        user: { name, email }
     });

})