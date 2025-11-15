import multer from 'multer';
import path from 'path';

const userStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const username = req.body.username || 'anonymous';
    const ext = path.extname(file.originalname);
    const timestamp = Date.now();
    cb(null, `${username}-${timestamp}${ext}`);
  }
});

const classTypeStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const className = (req.body.name || 'vclass').replace(/\s+/g, '-');
    const ext = path.extname(file.originalname);
    const timestamp = Date.now();
    cb(null, `${className}-${timestamp}${ext}`);
  }
});

function uploadUserFile(fieldName) {
  return multer({ storage: userStorage }).single(fieldName);
}

function uploadClassTypeImage(fieldName) {
  return multer({ storage: classTypeStorage }).single(fieldName);
}

export { uploadUserFile, uploadClassTypeImage };
