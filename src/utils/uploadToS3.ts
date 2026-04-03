const {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} = require("@aws-sdk/client-s3");

const dotenv = require("dotenv");

dotenv.config();

const bucketName = process.env.AWS_BUCKET_NAME;
const region = process.env.AWS_BUCKET_REGION;
const accessKeyId = process.env.AWS_ACCESS_KEY;
const secretAccessKey = process.env.AWS_SECRET_KEY;

const s3Client = new S3Client({
  region,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

export function uploadFileS3(file: any) {
  const uploadParams = {
    Bucket: bucketName,
    Key: file.name,
    Body: Buffer.from(file.data),
    ContentType: file.mimetype,
    ACL: "public-read",
  };
  return s3Client.send(new PutObjectCommand(uploadParams));
}

export const uploadImagesToS3 = async (
  value: any,
  folderName,
  img: any = ["image_url"]
) => {
  await Promise.all(
    img.map(async (v: any, i: any) => {
      if (!value.has_images?.includes(v)) {
        value[v] = value[v] === null || value[v] === "" ? null : undefined;
      } else {
        let { data, type } = value[v];
        const imageData = Buffer.from(data, "base64");
        const image_name = folderName + "/" + v + "-" + Date.now() + ".webp";
        const result = await uploadFileS3WithName(
          { data: imageData, mimetype: type },
          image_name
        );
        value[v] = result;
      }
    })
  );

  return value;
};

export const uploadPdfToS3 = async (
  value: any,
  folderName,
  img: any = ["image_url"]
) => {
  await Promise.all(
    img.map(async (v: any, i: any) => {
      if (!value.has_images?.includes(v)) {
        value[v] = value[v] === null || value[v] === "" ? null : undefined;
      } else {
        let { data, type } = value[v];
        const imageData = Buffer.from(data, "base64");
        const image_name = folderName + "/" + v + "-" + Date.now() + ".pdf";
        const result = await uploadFileS3WithName(
          { data: imageData, mimetype: type },
          image_name
        );
        value[v] = result;
      }
    })
  );
  return value;
};


// export const uploadFilesToS3 = async (
//   value: any,
//   folderName: string,
//   img: any = ["image_url"],
//   fileType: "webp" | "pdf" = "pdf" // Default to "webp", can be changed to "pdf"
// ) => {
//   await Promise.all(
//     img.map(async (v: any) => {
//       if (!value.has_images?.includes(v)) {
//         value[v] = value[v] === null || value[v] === "" ? null : undefined;
//       } else {
//         let { data, type } = value[v];
//         const imageData = Buffer.from(data, "base64");
//         // Determine file extension based on provided `fileType`
//         const fileExtension = fileType === "pdf" ? ".pdf" : ".webp";
//         const image_name = folderName + "/" + v + "-" + Date.now() + fileExtension;
        
//         const result = await uploadFileS3WithName(
//           { data: imageData, mimetype: type },
//           image_name
//         );
//         value[v] = result;
//       }
//     })
//   );
//   return value;
// };

export const uploadFilesToS3 = async (
  value: any,
  folderName: string,
  img: any = ["image_url"]
) => {
  await Promise.all(
    img.map(async (v: any) => {
      if (!value.has_images?.includes(v)) {
        value[v] = value[v] === null || value[v] === "" ? null : undefined;
      } else {
        let { data, type } = value[v];
        const imageData = Buffer.from(data, "base64");

        // Extract the file extension dynamically based on the mime type from the input.
        const fileExtension = type.includes("pdf") ? ".pdf" : ".webp";
        const image_name = folderName + "/" + v + "-" + Date.now() + fileExtension;

        const result = await uploadFileS3WithName(
          { data: imageData, mimetype: type },
          image_name
        );
        value[v] = result;
      }
    })
  );
  return value;
};


export const uploadFileS3WithName = async (file: any, image_name: any) => {
  const uploadParams = {
    Bucket: bucketName,
    Key: image_name,
    Body: Buffer.from(file.data),
    ContentType: file.mimetype,
    ACL: "public-read",
  };

  try {

    await s3Client.send(new PutObjectCommand(uploadParams));
    // Construct the S3 object URL based on the bucket and key
    const s3ObjectURL = `https://${bucketName}.s3.amazonaws.com/${image_name}`;
    return s3ObjectURL;
  } catch (error) {
    console.error("Error uploading file to S3:", error);
    throw error;
  }

  // return s3Client.send(new PutObjectCommand(uploadParams));
};
