import jwt from 'jsonwebtoken';
import { env } from '../../configs/env.configs';
import { IJwtService, IPayload } from '../../interfaces/jwt.interface';
import { injectable } from 'tsyringe';

@injectable()
export class JwtService implements IJwtService {
  public async generateRefreshToken(data: IPayload): Promise<string> {
    const secretKey = env.JWT_ACCESS_SECRET || '';
    const payload = {
      email: data.email,
      role: data.role,
      password: data.password,
      id:data._id
    };

    const token = jwt.sign(payload, secretKey, { expiresIn: '3d' });
    return token;
  }

  public async verifyJwtToken(token: string): Promise<IPayload> {
    const secretKey = env.JWT_ACCESS_SECRET || '';
    console.log("secret",secretKey)
    const decoded = jwt.verify(token, secretKey) as IPayload;
      console.log("decoded",decoded)
    return decoded;
  }

  public async generateAccessToken(data: IPayload): Promise<string> {
    const payload = {
      email: data.email,
      role: data.role,
     password: data.password,
     id:data._id
    };
    return jwt.sign(payload, env.JWT_ACCESS_SECRET || '', {
      expiresIn: '15m',
    });
  }
}