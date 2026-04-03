import slugifyFormat from "../src/utils/slugify-format";

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const endpoints = [
  // "Dashboard",
  // "Service Locations",
  // "Payouts",
  // "Admin Users",
  // "Pins",
  // "Helpers",
  // "Categories",
  // "Services",
  // "Extra Services",
  // "Chats",
  // "Bookings",
  "Helper Kits",
  "Helper Kit Bookings"
];

const permissionTypes = [
  "Create",
  "Read All",
  "Read Single",
  "Update",
  "Status Update",
];

async function createChildPermissions(parentPermissions: any[]) {
  const childPermissions: any[] = [];

  const permissions = await Promise.all(
    endpoints.map(
      async (cur) =>
        await Promise.all( permissionTypes.map(async (type) => {

            const parentPermission = parentPermissions.find((parent) => parent.name === cur );

            const childPermission: any = {
              name: type,
              slug: slugifyFormat(`${cur}-${type}`),
              parent_id: parentPermission?.id,
              level: 2,
            };

            childPermissions.push(childPermission);
            return childPermission;
          })
        )
    )
  );

  const flattenedPermissions = permissions.flat();

  await prisma.permission.createMany({
    data: flattenedPermissions.map((permission) => ({
      name: permission.name,
      slug: permission.slug,
      parent_id: permission.parent_id,
      level: permission.level,
    })),
  });
}

const createAdminPermissions = async () => {
  await prisma.permission.createMany({
    data: endpoints.map((type) => {
      return {
        name: type,
        slug: slugifyFormat(type),
        parent_id: null,
        level: 1,
      };
    }),
  });

  await createChildPermissions(await prisma.permission.findMany());
};


async function main() {
  //Admin permissions
  await createAdminPermissions()
}

main().then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.log(e);
    await prisma.$disconnect();
    process.exit(1);
  });
