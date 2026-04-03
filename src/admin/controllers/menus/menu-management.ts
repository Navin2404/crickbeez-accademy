import prisma from "../../../../prisma/prisma-client";
import { Request, Response } from "express";

export const createMenu = async (req: Request, res: Response) => {
  const { menu_name, menu_slug, menu_description, menu_position, status }: any =
    req.body;

  try {
    let exists = await prisma.menus.findFirst({
      select: {
        menu_name: true,
      },
      where: {
        menu_name: { contains: menu_name }, //mode: "insensitive",
      },
    });

    if (exists) {
      return res
        .status(402)
        .json({ message: "Menu name has been taken.", data: exists });
    }

    let queryResponse = await prisma.menus.create({
      select: {
        menu_name: true,
      },
      data: {
        menu_name: menu_name,
        menu_slug: menu_slug,
        menu_description: menu_description,
        menu_position: Number(menu_position),
        status: Number(status),
      },
    });

    return res.status(200).json({
      message: "Menu has been created successfully.",
      data: queryResponse,
    });
  } catch (e: any) {
    return res.status(500).send({ message: e?.message });
  }
};

export const updateMenu = async (req: Request, res: Response) => {
  const { menu_name, menu_slug, menu_description, menu_position, status } =
    req.body;
  let { id } = req.params;

  if (id == null && id == " ") {
    return res.status(402).send({ message: "Invalid request" });
  }

  try {
    const industry = await prisma.menus.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!industry) {
      return res.status(402).json({ message: "Invalid request" });
    }

    const exists = await prisma.menus.findFirst({
      select: {
        menu_name: true,
      },
      where: {
        menu_name: { contains: menu_name }, //mode: "insensitive",
        NOT: {
          id: Number(id),
        },
      },
    });

    if (exists) {
      return res
        .status(402)
        .json({ message: "Menu name has been taken.", data: exists });
    }

    let queryResponse = await prisma.menus.update({
      select: {
        menu_name: true,
      },
      where: {
        id: Number(id),
      },
      data: {
        menu_name: menu_name,
        menu_slug: menu_slug,
        menu_description: menu_description,
        menu_position: Number(menu_position),
        status: Number(status),
      },
    });

    return res.status(200).json({
      message: "Menu name has been updated successfully.",
      data: queryResponse,
    });
  } catch (e: any) {
    return res.status(500).send({ message: e?.message });
  }
};

export const deleteMenu = async (req: Request, res: Response) => {
  let { id } = req.params;
  if (id == null && id == " ") {
    return res.status(402).send({ message: "Invalid request." });
  }
  try {
    const exists = await prisma.menus.findFirst({
      where: {
        id: Number(id),
      },
    });

    if (!exists) {
      return res.status(402).json({ message: "Invalid request" });
    }

    let queryResponse = await prisma.menus.delete({
      select: {
        menu_name: true,
      },
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      message: "Requested menu has been deleted successfully",
      data: queryResponse,
    });
  } catch (e: any) {
    return res.status(500).json({ message: e?.message });
  }
};

export const getMenuList = async (req: Request, res: Response) => {
  try {
    let { page, limit, q, status, enabled }: any = req.query;

    page = page ? Number(page) : 1;
    limit = limit ? Number(limit) : 10;
    const startIndex = (page - 1) * 10;

    let filter: any = {};
    let skipTake: any = {
      skip: startIndex,
      take: limit,
    };

    const searchFilter: any = q
      ? {
          OR: [{ menu_name: { contains: q } }],
        }
      : {};

    filter = { ...filter, ...searchFilter };

    if (status != undefined) {
      let statusFilter: any = {
        status: Number(status),
      };
      filter = { ...filter, ...statusFilter };
      skipTake = {};
    }

    if (enabled) {
      let enabledFilter: any = {
        status: Number(enabled),
      };
      filter = { ...filter, ...enabledFilter };
    }

    let queryResponse = await prisma.menus.findMany({
      ...skipTake,
      where: filter,
      orderBy: {
        created_at: "desc",
      },
      select: {
        id: true,
        menu_name: true,
        menu_slug: true,
        menu_description: true,
        menu_position: true,
        status: true,
        created_at: true,
      },
    });

    const count = await prisma.menus.count({ where: filter });
    const totalPages = Math.ceil(count / limit);

    const response = {
      currentPage: page,
      totalPages: totalPages,
      total: count,
      data: queryResponse,
    };

    return res.status(200).json({
      message: "Menu has been listed successfully.",
      data: response,
    });
  } catch (e) {
    return res.status(500).json({ message: e?.message });
  }
};

//Getting countries details
export const getMenuDetail = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    let queryResponse = await prisma.menus.findFirst({
      where: {
        id: Number(id),
      },
      select: {
        id: true,
        menu_name: true,
        menu_slug: true,
        menu_description: true,
        menu_position: true,
        status: true,
        created_at: true,
      },
    });

    if (!queryResponse) {
      return res.status(402).json({
        message: "Invalid request.",
        data: [],
      });
    }

    return res.status(200).json({
      message: "Menu detail has been fetched successfully.",
      data: queryResponse,
    });
  } catch (e) {
    return res.status(500).json({ message: e?.message });
  }
};

export const statusUpdate = async (req: Request, res: Response) => {
  const { id, status } = req.params;
  try {
    if (!status) {
      return res.status(402).json({ message: "Status required", data: [] });
    }

    let statusParam = Number(status);
    if (statusParam != 0 && statusParam != 1) {
      return res.status(402).json({ message: "Invalid status", data: [] });
    }

    const industry = await prisma.menus.findUnique({
      where: {
        id: Number(id),
      },
      select: {
        status: true,
      },
    });

    if (!industry) {
      return res.status(402).json({ message: "Invalid request", data: [] });
    }

    const queryResponse = await prisma.menus.update({
      select: {
        menu_name: true,
        status: true,
      },
      where: {
        id: Number(id),
      },
      data: {
        status: statusParam,
      },
    });

    return res.status(200).json({
      message: "Menu status has been updated successfully.",
      data: queryResponse,
    });
  } catch (e) {
    return res.status(500).json({ message: e?.message });
  }
};
