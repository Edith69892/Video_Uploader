import { User } from "../models/user.models.js"

export const generateRefreshAndAccessToken = async (userId) => {
    const user = await User.findById(userId);
    const accessToken = user.genrateAccessToken();
    const refreshToken = user.genrateRefreshToken();

    user.refreshToken = refreshToken

    await user.save({ validateBeforeSave: false });

    return {accessToken, refreshToken}
}