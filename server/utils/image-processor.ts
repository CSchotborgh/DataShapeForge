import sharp from 'sharp';

export type DocumentType = 'text' | 'form' | 'receipt' | 'handwritten' | 'unknown';

interface ProcessedImage {
  buffer: Buffer;
  documentType: DocumentType;
  metadata: sharp.Metadata;
}

// Detect document type based on image characteristics
async function detectDocumentType(imageBuffer: Buffer): Promise<DocumentType> {
  const metadata = await sharp(imageBuffer).metadata();

  // Analyze image characteristics
  const stats = await sharp(imageBuffer)
    .stats();

  // Get grayscale channel statistics
  const { channels } = stats;
  const grayChannel = channels[0];

  // Calculate contrast and brightness
  const contrast = grayChannel.stdev; 
  const brightness = grayChannel.mean;

  // Detect document type based on image characteristics
  if (contrast > 50 && brightness < 200) {
    return 'receipt'; 
  } else if (contrast < 30) {
    return 'handwritten'; 
  } else if (brightness > 220) {
    return 'form'; 
  } else if (contrast > 40 && brightness > 180) {
    return 'text'; 
  }

  return 'unknown';
}

// Process image based on document type
async function processImage(imageBuffer: Buffer): Promise<ProcessedImage> {
  const documentType = await detectDocumentType(imageBuffer);
  let processedBuffer: Buffer;

  const baseImage = sharp(imageBuffer);
  const metadata = await baseImage.metadata();

  switch (documentType) {
    case 'receipt':
      processedBuffer = await baseImage
        .greyscale()
        .normalize()
        .sharpen({ sigma: 1.5 })
        .threshold(128)
        .toBuffer();
      break;

    case 'handwritten':
      processedBuffer = await baseImage
        .greyscale()
        .normalize()
        .median(2)
        .sharpen({ sigma: 1.0 })
        .gamma(1.2)
        .toBuffer();
      break;

    case 'form':
      processedBuffer = await baseImage
        .greyscale()
        .normalize()
        .sharpen()
        .threshold(160)
        .toBuffer();
      break;

    case 'text':
      processedBuffer = await baseImage
        .greyscale()
        .normalize()
        .sharpen()
        .threshold(150)
        .toBuffer();
      break;

    default:
      processedBuffer = await baseImage
        .greyscale()
        .normalize()
        .sharpen()
        .toBuffer();
  }

  return {
    buffer: processedBuffer,
    documentType,
    metadata
  };
}

export { processImage, detectDocumentType };