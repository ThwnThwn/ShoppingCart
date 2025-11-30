import { error } from 'console'
import dotenv from 'dotenv'
dotenv.config()
import jwt from 'jsonwebtoken' // k ai import 1 cái class nên là  viết thg
import { reject } from 'lodash'
import { resolve } from 'path'
import { TokenPayload } from '~/models/requests/User.requests'
// file này lưu hàm 'giúp mình ký ra 1 token' bằng jwt

export const signToken = ({
  payload,
  privateKey,
  options = { algorithm: 'HS256' }
}: {
  payload: string | Buffer | object
  privateKey: string
  options?: jwt.SignOptions
}) => {
  return new Promise<string>((resolve, reject) => {
    //khi kí thì promise sẽ trả ra chuỗi nên định nghĩa nó là string
    jwt.sign(payload, privateKey, options, (error, token) => {
      if (error) throw reject(error)
      else return resolve(token as string)
    })
  })
}

// làm hàm verify token
export const verifyToken = ({ token, privateKey }: { token: string; privateKey: string }) => {
  return new Promise<TokenPayload>((resolve, reject) => {
    /*là những gì mã hóa đc (nội dụng)*/
    jwt.verify(token, privateKey, (error, decode) => {
      if (error) throw reject(error)
      else return resolve(decode as TokenPayload)
    })
  })
}
