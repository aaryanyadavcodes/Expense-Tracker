
import jwt from 'jsonwebtoken';
import ApiError from '../utils/Apierror.js';
import { search_user_by_id } from '../Queries/user.queries.js';
import cookieParser from 'cookie-parser';

const verify = async (req, res, next) => {

    try {

        // Step 1: Extract access token from cookies
        // console.log(req.cookies)
        // console.log("Inside middleware")
        const access_token = req.cookies?.AccessToken;
        // console.log(access_token)

        if (!access_token) {
            throw new ApiError(401, "User is unauthorized");
        }

        // Step 2: Verify JWT token
        const decode = jwt.verify(
            access_token,
            process.env.ACCESS_TOKEN_SECRET
        );

        // Step 3: Check whether user exists in database
        const user = await search_user_by_id(decode.user_id);

        if (!user) {
            throw new ApiError(401, "User is unauthorized");
        }

        // Step 4: Attach user ID to request
        req.user = decode.user_id;
        // console.log(req.user)

        // Step 5: Move to next middleware/controller
        next();

    } catch (error) {
        next(error);
    }
};

export { verify };
