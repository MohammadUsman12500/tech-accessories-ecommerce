import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const productImages = {
  keyboard: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
  mouse: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80",
  headset: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=80",
  charger: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
  cable: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
  hub: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=80",
  stand: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&w=900&q=80",
  powerbank: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=80"
};

async function main() {
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash("admin12345", 12);
  const customerPassword = await bcrypt.hash("customer12345", 12);

  await prisma.user.createMany({
    data: [
      {
        name: "Store Admin",
        email: "admin@techaccessories.com",
        password: adminPassword,
        role: Role.ADMIN
      },
      {
        name: "Demo Customer",
        email: "customer@example.com",
        password: customerPassword,
        phone: "+1 555 0100",
        address: "42 Market Street"
      }
    ]
  });

  const categories = await Promise.all(
    [
      ["Keyboards", "keyboards", "Mechanical, wireless, and productivity keyboards"],
      ["Mice", "mice", "Gaming and office pointing devices"],
      ["Audio", "audio", "Headsets, earbuds, and speakers"],
      ["Chargers & Cables", "chargers-cables", "Fast chargers, USB-C cables, and adapters"],
      ["Stands & Hubs", "stands-hubs", "Laptop stands, docks, and USB hubs"]
    ].map(([name, slug, description]) =>
      prisma.category.create({ data: { name, slug, description } })
    )
  );

  const categoryBySlug = Object.fromEntries(categories.map((category) => [category.slug, category]));

  await prisma.product.createMany({
    data: [
      {
        name: "Apex Pro Mechanical Keyboard",
        slug: "apex-pro-mechanical-keyboard",
        description: "Hot-swappable blue switches, aluminum frame, white backlight, and USB-C connectivity.",
        brand: "ApexGear",
        sku: "KB-APX-PRO",
        image: productImages.keyboard,
        price: "129.99",
        stock: 28,
        featured: true,
        categoryId: categoryBySlug.keyboards.id
      },
      {
        name: "SlimType Wireless Keyboard",
        slug: "slimtype-wireless-keyboard",
        description: "Low-profile wireless keyboard with quiet scissor switches and multi-device pairing.",
        brand: "KeyNest",
        sku: "KB-SLIM-WL",
        image: productImages.keyboard,
        price: "64.99",
        stock: 45,
        featured: true,
        categoryId: categoryBySlug.keyboards.id
      },
      {
        name: "Compact 65 RGB Keyboard",
        slug: "compact-65-rgb-keyboard",
        description: "Space-saving 65 percent keyboard with programmable RGB and detachable braided cable.",
        brand: "ByteBoard",
        sku: "KB-C65-RGB",
        image: productImages.keyboard,
        price: "89.99",
        stock: 32,
        featured: false,
        categoryId: categoryBySlug.keyboards.id
      },
      {
        name: "ErgoWave Split Keyboard",
        slug: "ergowave-split-keyboard",
        description: "Ergonomic split layout with cushioned wrist rests for long work sessions.",
        brand: "KeyNest",
        sku: "KB-ERGO-SPLIT",
        image: productImages.keyboard,
        price: "149.99",
        stock: 18,
        featured: false,
        categoryId: categoryBySlug.keyboards.id
      },
      {
        name: "Pulse X Gaming Mouse",
        slug: "pulse-x-gaming-mouse",
        description: "26K DPI optical sensor, six programmable buttons, and lightweight honeycomb shell.",
        brand: "ApexGear",
        sku: "MS-PULSE-X",
        image: productImages.mouse,
        price: "59.99",
        stock: 50,
        featured: true,
        categoryId: categoryBySlug.mice.id
      },
      {
        name: "OfficeFlow Silent Mouse",
        slug: "officeflow-silent-mouse",
        description: "Silent-click wireless mouse with ergonomic grip and 18-month battery life.",
        brand: "DeskMate",
        sku: "MS-OFFICE-SILENT",
        image: productImages.mouse,
        price: "29.99",
        stock: 80,
        featured: false,
        categoryId: categoryBySlug.mice.id
      },
      {
        name: "TrackPro Bluetooth Mouse",
        slug: "trackpro-bluetooth-mouse",
        description: "Portable Bluetooth mouse with adjustable DPI and smooth glass tracking.",
        brand: "ByteBoard",
        sku: "MS-TRACK-BT",
        image: productImages.mouse,
        price: "39.99",
        stock: 41,
        featured: false,
        categoryId: categoryBySlug.mice.id
      },
      {
        name: "Creator Vertical Mouse",
        slug: "creator-vertical-mouse",
        description: "Vertical ergonomic mouse designed to reduce wrist strain during creative work.",
        brand: "DeskMate",
        sku: "MS-CREATOR-V",
        image: productImages.mouse,
        price: "49.99",
        stock: 24,
        featured: false,
        categoryId: categoryBySlug.mice.id
      },
      {
        name: "SonicBoom Wireless Headset",
        slug: "sonicboom-wireless-headset",
        description: "Low-latency 2.4GHz gaming headset with detachable mic and 40-hour battery.",
        brand: "SoundPeak",
        sku: "AU-SONIC-WL",
        image: productImages.headset,
        price: "99.99",
        stock: 30,
        featured: true,
        categoryId: categoryBySlug.audio.id
      },
      {
        name: "ClearCall USB Headset",
        slug: "clearcall-usb-headset",
        description: "Noise-canceling boom mic and comfortable pads for remote meetings.",
        brand: "SoundPeak",
        sku: "AU-CLEAR-USB",
        image: productImages.headset,
        price: "44.99",
        stock: 58,
        featured: false,
        categoryId: categoryBySlug.audio.id
      },
      {
        name: "PocketBass Bluetooth Speaker",
        slug: "pocketbass-bluetooth-speaker",
        description: "Compact waterproof Bluetooth speaker with punchy bass and USB-C charging.",
        brand: "WavePort",
        sku: "AU-POCKET-BASS",
        image: productImages.headset,
        price: "54.99",
        stock: 39,
        featured: false,
        categoryId: categoryBySlug.audio.id
      },
      {
        name: "AirLite True Wireless Earbuds",
        slug: "airlite-true-wireless-earbuds",
        description: "Active noise reduction, touch controls, and a pocket charging case.",
        brand: "WavePort",
        sku: "AU-AIRLITE-TWS",
        image: productImages.headset,
        price: "79.99",
        stock: 65,
        featured: true,
        categoryId: categoryBySlug.audio.id
      },
      {
        name: "VoltMax 65W USB-C Charger",
        slug: "voltmax-65w-usb-c-charger",
        description: "GaN fast charger for laptops, tablets, and phones with two USB-C ports.",
        brand: "ChargeLab",
        sku: "CH-VOLT-65W",
        image: productImages.charger,
        price: "49.99",
        stock: 72,
        featured: true,
        categoryId: categoryBySlug["chargers-cables"].id
      },
      {
        name: "TurboCharge 30W Wall Adapter",
        slug: "turbocharge-30w-wall-adapter",
        description: "Compact USB-C PD adapter for fast mobile charging at home or travel.",
        brand: "ChargeLab",
        sku: "CH-TURBO-30W",
        image: productImages.charger,
        price: "24.99",
        stock: 90,
        featured: false,
        categoryId: categoryBySlug["chargers-cables"].id
      },
      {
        name: "FlexCord USB-C Cable 2m",
        slug: "flexcord-usb-c-cable-2m",
        description: "Braided 100W USB-C to USB-C cable with reinforced connectors.",
        brand: "CableCore",
        sku: "CB-FLEX-USBC-2M",
        image: productImages.cable,
        price: "17.99",
        stock: 120,
        featured: false,
        categoryId: categoryBySlug["chargers-cables"].id
      },
      {
        name: "MagLink 3-in-1 Charging Cable",
        slug: "maglink-3-in-1-charging-cable",
        description: "Multi-tip cable for USB-C, Lightning, and Micro-USB devices.",
        brand: "CableCore",
        sku: "CB-MAGLINK-3IN1",
        image: productImages.cable,
        price: "19.99",
        stock: 88,
        featured: false,
        categoryId: categoryBySlug["chargers-cables"].id
      },
      {
        name: "DockMate 8-in-1 USB-C Hub",
        slug: "dockmate-8-in-1-usb-c-hub",
        description: "HDMI, Ethernet, SD reader, USB-A, and USB-C power delivery in a compact hub.",
        brand: "DockMate",
        sku: "HB-DOCK-8IN1",
        image: productImages.hub,
        price: "69.99",
        stock: 36,
        featured: true,
        categoryId: categoryBySlug["stands-hubs"].id
      },
      {
        name: "AluRise Laptop Stand",
        slug: "alurise-laptop-stand",
        description: "Adjustable aluminum stand with anti-slip pads and open cooling design.",
        brand: "DeskMate",
        sku: "ST-ALURISE",
        image: productImages.stand,
        price: "39.99",
        stock: 44,
        featured: false,
        categoryId: categoryBySlug["stands-hubs"].id
      },
      {
        name: "PhoneGrip MagSafe Stand",
        slug: "phonegrip-magsafe-stand",
        description: "Magnetic desktop stand for compatible phones with adjustable viewing angle.",
        brand: "DockMate",
        sku: "ST-PHONE-MAG",
        image: productImages.stand,
        price: "34.99",
        stock: 57,
        featured: false,
        categoryId: categoryBySlug["stands-hubs"].id
      },
      {
        name: "PowerStack 20000mAh Bank",
        slug: "powerstack-20000mah-bank",
        description: "High-capacity power bank with 22.5W fast charging and LED battery display.",
        brand: "ChargeLab",
        sku: "PB-STACK-20K",
        image: productImages.powerbank,
        price: "54.99",
        stock: 52,
        featured: true,
        categoryId: categoryBySlug["chargers-cables"].id
      }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
