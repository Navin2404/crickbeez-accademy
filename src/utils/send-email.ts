import { Request, Response } from "express";
import Handlebars from "handlebars";
import { sendEmailNotificationByGmail } from "./email";
const fs = require("fs");
const path = require("path");


export const sendEmail = async (data: any) => {
  let templateName = data.template_name ?? "";
  try {
    // let filePath = path.join(__dirname, "/email-templates/" + templateName + ".html");
    // return { message: filePath };
    let filePath = "";
    if (process.env.APP_ENV == "local") {
      filePath = path.join(
        __dirname,
        "/email-templates/" + templateName + ".html"
      );
    } else {
      filePath = path.join(
        __dirname,
        "/email-templates/" + templateName + ".html"
      );
    }

    //return { message: filePath };

    const template = fs.readFileSync(filePath, { encoding: "utf-8" });
    const compiledTemplate = Handlebars.compile(template);
    const htmlContent = compiledTemplate(data);

    let smtpResponse: any = await sendEmailNotificationByGmail(
      data.to_email,
      data.subject,
      htmlContent,
      data.from_email
    );
    

    data.from_email = process.env.EMAIL_USER ?? "";

    await storeEmailLogs(data, htmlContent, smtpResponse);
    return smtpResponse;
  } catch (e: any) {
    return { message: e?.message };
  }
};

export const storeEmailLogs = async (
  data: any,
  content: string,
  response: any
) => {
  await prisma.logs.create({
    data: {
      from_email: data.from_email,
      to_email: data.to_email,
      subject: data.subject,
      content: JSON.stringify(content),
      response: JSON.stringify(response),
    },
  });
};
