import path from 'path'
import fs from 'fs' // module chứa các method xử lý file
import formidable, { File, Files } from 'formidable'
import { Request } from 'express'
import { error } from 'console'
import { UPLOAD_IMAGE_TENP_DIR, UPLOAD_VIDEO_DIR, UPLOAD_VIDEO_TENP_DIR } from '~/constants/dir'

export const initFolder = () => {
  //   truy vết đường link này xem có đến được thư mục nào không
  //   nếu mà tìm không được thì tạo mới thư mục
  ;[UPLOAD_VIDEO_TENP_DIR, UPLOAD_IMAGE_TENP_DIR].forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, {
        recursive: true // cho phép tạo lồng các thư mục
      })
    }
  })
}

// là hàm nhận vào req và ep req đi qua lưới lọc

// của formdable đểlấy các file
// và mình sẽ chỉ lấy các file là ảnh mà thôi
export const handleUploadImage = async (req: Request) => {
  // tạo lưới lọc
  const form = formidable({
    uploadDir: UPLOAD_IMAGE_TENP_DIR,
    maxFiles: 4,
    maxFileSize: 300 * 1024 * 4, // 300kb * 4
    keepExtensions: true, // giữ lại đuôi của file
    filter: ({ name, originalFilename, mimetype }) => {
      // name: name | key  được truyền vào trong <input name = 'blabla'>
      // originalFilename: tên gốc của file
      // mimetype: 'định dạng kiểu cuả file'
      // console.log(name, originalFilename, mimetype)

      // phải gửi file trong field có name là image và kiểu file là image
      const valid = name === 'image' && Boolean(mimetype?.includes('image/'))
      // nếu lhoong valid thì mình bắn lỗi về s
      if (!valid) {
        form.emit('error' as any, new Error('File type not valid') as any)
      }
      return valid
    }
  })

  // xài form vừa tạo
  return new Promise<File[]>((resolve, reject) => {
    form.parse(req, (err, fields, files) => {
      if (err) return reject(err)
      if (!files.image) {
        return reject(new Error('Image is empty'))
      }
      return resolve(files.image as File[])
    })
  })
}

// hàm tiện ích, hàm mnhanaj vào filename: asd.asd.png => asd-asd
// lấy asdasd bỏ .png để sau này thêm .jpeg
export const getNameFromFullNameFile = (filename: string) => {
  const nameArr = filename.split('.')
  nameArr.pop() // bỏ cuối
  return nameArr.join('-')
}

export const getExtension = (filename: string) => {
  const nameArr = filename.split('.')
  return nameArr.pop() // pop là xóa và trả ra pt cuối
}

export const handleUploadVideo = async (req: Request) => {
  // tạo lưới lọc
  const form = formidable({
    uploadDir: UPLOAD_VIDEO_DIR,
    maxFiles: 1,
    maxFileSize: 1024 * 1024 * 50, // 50mb
    keepExtensions: true, // giữ lại đuôi của file
    filter: ({ name, originalFilename, mimetype }) => {
      // name: name | key  được truyền vào trong <input name = 'blabla'>
      // originalFilename: tên gốc của file
      // mimetype: 'định dạng kiểu cuả file'
      // console.log(name, originalFilename, mimetype)

      // phải gửi file trong field có name là image và kiểu file là image
      const valid = name === 'video' && Boolean(mimetype?.includes('video/'))
      // nếu lhoong valid thì mình bắn lỗi về s
      if (!valid) {
        form.emit('error' as any, new Error('File type not valid') as any)
      }
      return valid
    }
  })

  // xài form vừa tạo
  return new Promise<File[]>((resolve, reject) => {
    form.parse(req, (err, fields, files) => {
      if (err) return reject(err)
      if (!files.video) {
        return reject(new Error('Video is empty'))
      }
      return resolve(files.video as File[])
    })
  })
}
