import response from "../utlis/responseHandler.js";
import jwt from "jsonwebtoken"


export const authMiddleware = (req, res, next) => {
    const authToken = req.cookies?.auth_token;
    // const authToken = localStorage.getItem("auth_Token")
    if (!authToken) {
        return response(res, 400, "token not found, UnAuthorized Access.")
    }

    try {
        const decoded = jwt.verify(authToken, process.env.JWT_SECRET)
        req.user = decoded;
        console.log(req.user);
        next();

    } catch (error) {
        console.log(error);
        return response(res, 400, "UnAuthorized Access.");
    }
}
