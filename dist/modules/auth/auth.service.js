"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("../../common");
const init_1 = require("../../common/cache/redis/init");
const init_2 = require("../../common/email/mail-jet/init");
const jwt_utils_1 = require("../../common/utils/jwt.utils");
const user_repository_1 = require("../../DB/models/user/user.repository");
const redis_service_1 = require("../../DB/redis.service");
class AuthService {
    userRepository;
    mailerProvider;
    cacheProvider;
    // private UserRepository: UserRepository;
    constructor(userRepository, mailerProvider, cacheProvider) {
        this.userRepository = userRepository;
        this.mailerProvider = mailerProvider;
        this.cacheProvider = cacheProvider;
        // this.UserRepository = new UserRepository();
    }
    async signup(signupDTO) {
        const { email } = signupDTO;
        //check user  existence
        const userExist = await this.userRepository.getOne({ email });
        if (userExist)
            throw new common_1.ConflictExcption("user already exists");
        // hash password
        signupDTO.password = await (0, common_1.hash)(signupDTO.password);
        // encryption phone number
        if (signupDTO.phoneNumber)
            signupDTO.phoneNumber = (0, common_1.encryption)(signupDTO.phoneNumber);
        // send otp
        const otp = (0, common_1.generateOTP)();
        //send email
        // await this.mailerProvider.send(signupDTO.email,subject: "confirm email",)
        await this.mailerProvider.send(signupDTO.email, "re-send otp", `<p>your otp is ${otp}</p>`);
        //save otp inti cache ttl
        await (0, redis_service_1.setIntoCache)(`${signupDTO.email}:otp`, otp, 3 * 60);
        //create user into redis
        await (0, redis_service_1.setIntoCache)(signupDTO.email, JSON.stringify(signupDTO), 3 * 24 * 60 * 60);
    }
    async VerifyAccount(verifyAccountDTO) {
        //get users
        const userData = await (0, redis_service_1.getFromCache)(verifyAccountDTO.email);
        if (!userData)
            throw new common_1.NotFoundExcption("user not found");
        //otp
        const otp = await (0, redis_service_1.getFromCache)(`${verifyAccountDTO.email}:otp`);
        if (!otp)
            throw new common_1.BadRequestExcption("expire otp");
        if (otp != verifyAccountDTO.otp)
            throw new common_1.BadRequestExcption("invalid otp");
        await this.userRepository.create(JSON.parse(userData));
        //delete
        await (0, redis_service_1.deleteFromCache)(`${verifyAccountDTO.email}:otp`);
        await (0, redis_service_1.deleteFromCache)(`${verifyAccountDTO.email}`);
    }
    async sendOtpDTO(sendOtpDTO) {
        //check email
        const userExistIntoDB = await this.userRepository.getOne({
            email: sendOtpDTO.email,
        });
        const userExistInToCache = await (0, redis_service_1.getFromCache)(sendOtpDTO.email);
        if (!userExistInToCache && !userExistIntoDB) {
            throw new common_1.NotFoundExcption("user not found, please singup");
        }
        //chect already
        const otpExist = await (0, redis_service_1.getFromCache)(`${sendOtpDTO.email}:otp`);
        if (otpExist) {
            throw new common_1.BadRequestExcption("alraedy have a valid otp");
        }
        // genderate new otp
        // const otp = generateOTP();
        // sendMail({
        //   to: sendOtpDTO.email,
        //   subject: "re-send otp",
        //   html: `<p>you otp is ${otp}</p>`,
        // });
        // await setIntoCache(`${sendOtpDTO.email}:otp`, otp, 3 * 60);
    }
    async resetPassword(resetPasswordDTO) {
        const userExist = await this.userRepository.getOne({
            email: resetPasswordDTO.email,
        });
        if (!userExist) {
            throw new common_1.NotFoundExcption("user not found");
        }
        //check otp valid
        const otp = await (0, redis_service_1.getFromCache)(`${resetPasswordDTO.email}:otp`);
        if (otp != resetPasswordDTO.otp) {
            throw new common_1.BadRequestExcption("invalid otp");
        }
        //hash password
        resetPasswordDTO.newPassword = await (0, common_1.hash)(resetPasswordDTO.newPassword);
        //update password
        this.userRepository.updateOne({ email: resetPasswordDTO.email }, { password: resetPasswordDTO.newPassword });
    }
    async login(loginDTO) {
        const userExist = await this.userRepository.getOne({
            email: loginDTO.email,
        });
        if (!userExist) {
            throw new common_1.NotFoundExcption("user not found");
        }
        const match = await (0, common_1.compare)(loginDTO.password, userExist.password);
        if (!match)
            throw new common_1.BadRequestExcption("password incorrect");
        const accessToken = (0, jwt_utils_1.generateAccessToken)({
            email: loginDTO.email,
            sub: userExist?._id.toString(),
        });
        // const refreshToken = generatR({email:loginDTO.email, sub:userExist?._id.toString()});
        if (loginDTO.FCM) {
            await this.cacheProvider.addToSet(`${userExist._id.toString()}:FCM`, loginDTO.FCM);
            // return {accessToken,refreshToken};
            return { accessToken };
        }
    }
    async logout(userId, fcm) {
        await this.cacheProvider.rmSet(`${userId}:FCM`, fcm);
    }
}
exports.default = new AuthService(user_repository_1.userRepo, init_2.mailjetProvider, init_1.redisCaheProvider);
