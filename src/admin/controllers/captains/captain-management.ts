import { PrismaClient } from '@prisma/client';
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createCaptain = async (req: Request, res: Response) => {
  const { name, email, phone, dob, father_name, alternate_contact, player_type, shirt_size, jersey_number, transaction_id, transaction_image,experience } = req.body;

  try {
    const existingCaptain = await prisma.captain.findFirst({
      where: {
        OR: [
          { email },
          { phone }
        ]
      },
    });

    if (existingCaptain) {
      return res.status(400).json({
        message: "A Captain with the same email or phone already exists.",
      });
    }

    const captain = await prisma.captain.create({
      data: {
        name,
        email,
        phone,
        dob: new Date(dob),
        father_name,
        alternate_contact,
        player_type,
        shirt_size,
        jersey_number,
        transaction_id,
        transaction_image,
        experience
      },
    });

    return res.status(200).json({
      message: "Captain has been created successfully.",
      data: captain,
    });
  } catch (e: any) {
    return res.status(500).send({ message: e?.message });
  }
};

export const updateCaptain = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email, phone, dob, father_name, alternate_contact, player_type, shirt_size, jersey_number, transaction_id, transaction_image } = req.body;

  try {
    const existingCaptain = await prisma.captain.findFirst({
      where: {
        AND: [
          { id: { not: Number(id) } },
          {
            OR: [
              { email },
              { phone }
            ]
          }
        ]
      },
    });

    if (existingCaptain) {
      return res.status(400).json({
        message: "A Captain with the same email or phone already exists.",
      });
    }

    const captain = await prisma.captain.update({
      where: { id: parseInt(id) },
      data: {
        name,
        email,
        phone,
        dob: new Date(dob),
        father_name,
        alternate_contact,
        player_type,
        shirt_size,
        jersey_number,
        transaction_id,
        transaction_image,
      },
    });

    return res.status(200).json({
      message: "Captain has been updated successfully.",
      data: captain,
    });
  } catch (e: any) {
    return res.status(500).send({ message: e?.message });
  }
};

export const deleteCaptain = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await prisma.captain.delete({
      where: { id: parseInt(id) },
    });

    return res.status(200).json({
      message: "Captain has been deleted successfully.",
    });
  } catch (e: any) {
    return res.status(500).send({ message: e?.message });
  }
};

export const getCaptainList = async (req: Request, res: Response) => {
  try {
    const captains = await prisma.captain.findMany();
    return res.status(200).json({
      data: captains,
    });
  } catch (e: any) {
    return res.status(500).send({ message: e?.message });
  }
};

export const getCaptainDetail = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const captain = await prisma.captain.findUnique({
      where: { id: parseInt(id) },
    });

    if (!captain) {
      return res.status(404).json({ message: "Captain not found" });
    }

    return res.status(200).json({
      data: captain,
    });
  } catch (e: any) {
    return res.status(500).send({ message: e?.message });
  }
};
