import express, { Router } from 'express'
import { UPLOAD_IMAGE_DIR } from '~/constants/dir'
import { uploadImageController, uploadVideoController } from '~/controllers/medias.controllers'
import { accessTokenValidator } from '~/middlewares/users.middlewares'
import { wrapAsync } from '~/utils/handlers'
const mediaRouter = Router()

//route giúp người dùng upload 1 hình
mediaRouter.post('/upload-image', accessTokenValidator, wrapAsync(uploadImageController))
// mediaRouter.use('/', express.static(UPLOAD_IMAGE_DIR)) // cách này lỏ đó
mediaRouter.post('/upload-video', accessTokenValidator, wrapAsync(uploadVideoController))

export default mediaRouter
