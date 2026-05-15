import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
  MaxFileSizeValidator
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { existsSync, mkdirSync } from 'fs';

@Controller('upload')
export class UploadController {
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (req, file, callback) => {
          let folder = 'OTHERS';
          if (file.mimetype.startsWith('image/')) folder = 'IMAGE';
          else if (file.mimetype.startsWith('video/')) folder = 'MOVIE';
          else if (file.mimetype.startsWith('audio/')) folder = 'SOUND';
          else if (
            file.mimetype.includes('pdf') ||
            file.mimetype.includes('epub') ||
            file.mimetype.includes('application/msword')
          ) {
            folder = 'BOOK';
          }

          const uploadPath = `./uploads/${folder}`;

          if (!existsSync(uploadPath)) {
            mkdirSync(uploadPath, { recursive: true });
          }

          callback(null, uploadPath);
        },
        filename: (req, file, callback) => {
          // Генеруємо унікальне ім'я файлу
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 100 }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    // Дістаємо назву папки з шляху (наприклад, 'IMAGE')
    const folder = file.destination.split('/').pop();

    return {
      url: `/uploads/${folder}/${file.filename}`,
      name: file.originalname,
      size: file.size,
      mimetype: file.mimetype,
    };
  }
}
