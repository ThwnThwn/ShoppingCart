import { Request, Response, NextFunction } from 'express'
import HTTP_STATUS from '~/constants/httpStatus'
import path from 'path'
import formidable from 'formidable'
import { getNameFromFullNameFile, handleUploadImage } from '~/utils/file'
import sharp from 'sharp'
import { UPLOAD_IMAGE_DIR } from '~/constants/dir'
import mediasServices from '~/services/medias.services'
export const uploadImageController = async (
  req: Request, //
  res: Response,
  next: NextFunction
) => {
  const infor = await mediasServices.handleUploadImage(req)
  // xử lý file
  res.json({
    message: 'Upload image successfully',
    infor
  })
}

export const uploadVideoController = async (
  req: Request, //
  res: Response,
  next: NextFunction
) => {
  const infor = await mediasServices.handleUploadVideo(req)
  res.status(HTTP_STATUS.OK).json({
    message: 'Upload video successflly',
    infor
  })
}
