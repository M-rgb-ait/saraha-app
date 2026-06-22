import { inject, injectable } from "tsyringe";
import {
  BadRequestExcption,
  compare,
  ConflictExcption,
  encryption,
  generateOTP,
  hash,
  NotFoundExcption,
  // sendEail,
} from "../../common";
import { ICahesProvider } from "../../common/cache/cache.interface";
import { IMailProvider } from "../../common/email/email.interface";
import { generateAccessToken } from "../../common/utils/jwt.utils";
import { UserRepository } from "../../DB/models/user/user.repository";
import {
  deleteFromCache,
  getFromCache,
  setIntoCache,
} from "../../DB/redis.service";
import {
  LoginDTO,
  ResetPasswordDTO,
  SignupDTO,
  SrndOtpDTO,
  VerifyAccountDTO,
} from "./auth.dto";
import { TOKENS } from "../../common/di/token";

@injectable()
export class AuthService {
  // private UserRepository: UserRepository;
  constructor(
    @inject(TOKENS.UserRepository) private userRepository: UserRepository,
    @inject(TOKENS.NodeMailerProvider) private mailerProvider: IMailProvider,
    @inject(TOKENS.RedisCahesProvider)
    private readonly cacheProvider: ICahesProvider,
  ) {
    // this.UserRepository = new UserRepository();
  }

  async signup(signupDTO: SignupDTO) {
    const { email } = signupDTO;
    //check user  existence
    const userExist = await this.userRepository.getOne({ email });
    if (userExist) throw new ConflictExcption("user already exists");
    // hash password
    signupDTO.password = await hash(signupDTO.password);
    // encryption phone number
    if (signupDTO.phoneNumber)
      signupDTO.phoneNumber = encryption(signupDTO.phoneNumber);
    // send otp
    const otp = generateOTP();
    //send email
    // await this.mailerProvider.send(signupDTO.email,subject: "confirm email",)
    await this.mailerProvider.send(
      signupDTO.email,
      "re-send otp",
      `<p>your otp is ${otp}</p>`,
    );
    //save otp inti cache ttl
    await setIntoCache(`${signupDTO.email}:otp`, otp, 3 * 60);
    //create user into redis
    await setIntoCache(
      signupDTO.email,
      JSON.stringify(signupDTO),
      3 * 24 * 60 * 60,
    );
  }
  async VerifyAccount(verifyAccountDTO: VerifyAccountDTO) {
    //get users
    const userData = await getFromCache(verifyAccountDTO.email);
    if (!userData) throw new NotFoundExcption("user not found");
    //otp
    const otp = await getFromCache(`${verifyAccountDTO.email}:otp`);
    if (!otp) throw new BadRequestExcption("expire otp");
    if (otp != verifyAccountDTO.otp)
      throw new BadRequestExcption("invalid otp");
    await this.userRepository.create(JSON.parse(userData));
    //delete
    await deleteFromCache(`${verifyAccountDTO.email}:otp`);
    await deleteFromCache(`${verifyAccountDTO.email}`);
  }
  async sendOtpDTO(sendOtpDTO: SrndOtpDTO) {
    //check email
    const userExistIntoDB = await this.userRepository.getOne({
      email: sendOtpDTO.email,
    });
    const userExistInToCache = await getFromCache(sendOtpDTO.email);
    if (!userExistInToCache && !userExistIntoDB) {
      throw new NotFoundExcption("user not found, please singup");
    }
    //chect already
    const otpExist = await getFromCache(`${sendOtpDTO.email}:otp`);
    if (otpExist) {
      throw new BadRequestExcption("alraedy have a valid otp");
    }
    // genderate new otp
    // const otp = generateOTP();
    // sendMail({
    //   to: sendOtpDTO.email,
    //   subject: "re-send otp",
    //   html: `<p>you otp is ${otp}</p>`,
    // });
    const otp = generateOTP();
    console.log("otp", otp);
    await this.mailerProvider.send(
      sendOtpDTO.email,
      "re-send otp",
      `<p> your otp is ${otp}`,
    );
  }
  async resetPassword(resetPasswordDTO: ResetPasswordDTO) {
    const userExist = await this.userRepository.getOne({
      email: resetPasswordDTO.email,
    });
    if (!userExist) {
      throw new NotFoundExcption("user not found");
    }
    //check otp valid
    const otp = await getFromCache(`${resetPasswordDTO.email}:otp`);
    if (otp != resetPasswordDTO.otp) {
      throw new BadRequestExcption("invalid otp");
    }
    //hash password
    resetPasswordDTO.newPassword = await hash(resetPasswordDTO.newPassword);
    //update password
    this.userRepository.updateOne(
      { email: resetPasswordDTO.email },
      { password: resetPasswordDTO.newPassword },
    );
  }
  async login(loginDTO: LoginDTO) {
    const userExist = await this.userRepository.getOne({
      email: loginDTO.email,
    });
    if (!userExist) {
      throw new NotFoundExcption("user not found");
    }
    const match = await compare(loginDTO.password, userExist.password);
    if (!match) throw new BadRequestExcption("password incorrect");
    const accessToken = generateAccessToken({
      email: loginDTO.email,
      sub: userExist?._id.toString(),
    });
    // const refreshToken = generatR({email:loginDTO.email, sub:userExist?._id.toString()});
    if (loginDTO.FCM) {
      await this.cacheProvider.addToSet(
        `${userExist._id.toString()}:FCM`,
        loginDTO.FCM,
      );
      // return {accessToken,refreshToken};
      return { accessToken };
    }
  }
  async logout(userId: string, fcm: string): Promise<void> {
    await this.cacheProvider.rmSet(`${userId}:FCM`, fcm);
  }
  // resetPassword(resetPasswordDTO: ResetPasswordDTO) {}
}
