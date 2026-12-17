import { createRequire } from 'node:module';
import mammoth from 'mammoth';
import multer from 'multer';
import { AppError } from '../utils/AppError.js';

const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse') as (buf: Buffer) => Promise<{ text: string }>;

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export const resumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      return cb(
        new AppError('Only PDF and DOCX resume files are allowed', 400, 'INVALID_FILE_TYPE')
      );
    }
    cb(null, true);
  },
});

export async function extractResumeText(file: Express.Multer.File): Promise<string> {
  if (!file || !file.buffer) {
    throw new AppError('No resume file provided', 400, 'MISSING_FILE');
  }

  try {
    if (file.mimetype === 'application/pdf') {
      const data = await pdfParse(file.buffer);
      return data.text.trim();
    }

    if (
      file.mimetype ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      const result = await mammoth.extractRawText({ buffer: file.buffer });
      return result.value.trim();
    }

    throw new AppError('Unsupported file format', 400, 'INVALID_FILE_TYPE');
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError('Failed to parse resume document', 422, 'RESUME_PARSE_ERROR');
  }
}
