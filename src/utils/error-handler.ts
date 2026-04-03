import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientValidationError,
} from "@prisma/client/runtime/library";

export async function handlePrismaError(error) {
  if (error instanceof PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002":
        console.error(
          "Custom Message: A unique constraint violation occurred."
        );
        return "Custom Message: A unique constraint violation occurred.";
        break;
      case "P2003":
        console.error("Custom Message: Foreign key constraint failed.");
        return "Custom Message: Foreign key constraint failed.";
        break;
      case "P2004":
        console.error("Custom Message: A database constraint failed.");
        return "Custom Message: A database constraint failed.";
        break;
      case "P2025":
        console.error("Custom Message: Record not found.");
        return "Custom Message: Record not found.";
        break;
      case "P2016":
        console.error("Custom Message: Invalid value provided.");
        return "Custom Message: Invalid value provided.";
        break;
      case "P2017":
        console.error("Custom Message: Records not connected properly.");
        return "Custom Message: Records not connected properly.";
        break;
      default:
        console.error(
          `Custom Message: Prisma error occurred with code ${error.code}.`
        );
        return "Custom Message: Prisma error occurred with code ${error.code}.";
    }
  } else if (error instanceof PrismaClientValidationError) {
    console.error("Custom Message: Validation error occurred.");
    return "Custom Message: Validation error occurred.";
  } else if (error instanceof PrismaClientInitializationError) {
    console.error("Custom Message: Initialization error occurred.");
    return "Custom Message: Initialization error occurred.";
  } else {
    console.error("Custom Message: An unknown error occurred.");
    if(error.message == undefined) {
        return `Custom Message: An unknown error occurred due to invalid field.`;
    }
    return `Custom Message: An unknown error occurred - ${error.message}`;
  }
}
