import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // 1. Default Admin User
  const passwordHash = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@accupartsmetal.com' },
    update: {},
    create: {
      name: 'Accuparts Admin',
      email: 'admin@accupartsmetal.com',
      passwordHash,
      role: 'ADMIN',
    },
  });

  // 2. Site Settings (from accupartsmetal.com)
  const existingSetting = await prisma.siteSetting.findFirst();
  if (!existingSetting) {
    await prisma.siteSetting.create({
      data: {
        companyName: 'Accuparts Metal Industries',
        tagline: 'Precision-Crafted Brass Components Manufacturer & Exporter',
        logoUrl: '/assets/img/logo.png',
        faviconUrl: '/assets/img/favicon.png',
        phone: '+91 97254 70062',
        secondaryPhone: '+91 97254 91450',
        whatsapp: '919725470062',
        email: 'info@accupartsmetal.com',
        address:
          'Survey No 88, Plot No 10, Hari Om Industrial Estate Revenue, Near Kansumra, Behind Nayara Petrol Pump, Jamnagar, Gujarat, India',
        state: 'Gujarat',
        gstin: '24AAAAA0000A1Z5',
        mapUrl: 'https://maps.app.goo.gl/GQhxWW1zuzqWp1gu6',
        businessHours: 'Monday - Saturday: 8:00 AM - 6:00 PM (Friday Closed)',
        socialLinks: {
          facebook: 'https://www.facebook.com/',
          instagram: 'https://www.instagram.com/',
          linkedin: 'https://www.linkedin.com/',
        },
        seoTitle: 'Accuparts Metal Industries | Precision Brass Components Manufacturer',
        seoDescription:
          'Accuparts Metal Industries is a leading manufacturer and supplier of precision-crafted brass turned components, brass nuts, inserts, fasteners, electrical parts, and custom CNC turned parts in Jamnagar, Gujarat, India.',
        seoKeywords:
          'Accuparts Metal Industries, Brass Components, Precision Brass Turned Connectors, Brass Nuts, Electric Brass Components, Brass Inserts, Brass Fasteners, Brass Tube Inserts, Brass Stand Offs, Jamnagar Brass',
      },
    });
  }

  // 3. Categories & Products (exact slugs matching accupartsmetal.com/specification/<slug>)
  const catalog = [
    {
      name: 'Precision Brass Turned Connectors',
      slug: 'precision-brass-turned-connectors',
      imageUrl: '/assets/img/category/thumb_IMAGE 2.webp',
      description:
        'High-precision CNC & automats turned brass connectors engineered for tight tolerances, leak-proof performance, and superior conductivity.',
      products: [
        {
          name: 'Precision Brass Turned Connectors',
          slug: 'precision-brass-turned-connectors',
          shortDescription:
            'Custom precision brass turned connectors manufactured to DIN, BS, ASTM, and customer-specific drawings.',
          fullDescription:
            'Accuparts Metal Industries manufactures high-precision Brass Turned Connectors using high-grade free-cutting brass (CZ121 / IS 319). Ideal for pneumatic, hydraulic, automotive, and electrical assemblies requiring exact thread tolerances and corrosion resistance.',
          images: [
            '/assets/img/category/thumb_IMAGE 2.webp',
            '/assets/img/slider/1. Brass Precision components.webp',
          ],
          specifications: [
            { label: 'Material', value: 'Free Cutting Brass IS 319 Type (I) / BS 249 / CZ121' },
            { label: 'Threads', value: 'ISO Metric, BSP, BSPT, NPT, UNC, UNF' },
            { label: 'Size Range', value: 'M2 to M48 / Custom as per drawing' },
            { label: 'Finish / Coating', value: 'Natural Brass, Nickel Plated, Tin Plated, Chrome' },
            { label: 'Tolerance', value: '+/- 0.02 mm' },
          ],
          applications: [
            'Pneumatic & Hydraulic Systems',
            'Automotive Fuel & Brake Lines',
            'Industrial Instrumentation',
            'Fluid & Gas Control Valves',
          ],
          hsnCode: '74199990',
          defaultRate: 45,
          isFeatured: true,
        },
      ],
    },
    {
      name: 'Brass Nuts',
      slug: 'brass-nuts',
      imageUrl: '/assets/img/category/thumb_BRASS NUTS 1.webp',
      description:
        'Hex nuts, lock nuts, dome nuts, knurled nuts, and custom precision brass nuts in metric and imperial threads.',
      products: [
        {
          name: 'Brass Nuts',
          slug: 'brass-nuts',
          shortDescription:
            'Precision machined Hex, Lock, Flange, Dome, and Knurled Brass Nuts for industrial and electrical fastening.',
          fullDescription:
            'Our Brass Nuts are precision-turned and forged for maximum thread strength, vibration resistance, and long-term durability in corrosive environments.',
          images: [
            '/assets/img/category/thumb_BRASS NUTS 1.webp',
            '/assets/img/slider/2. Brass Nuts.webp',
          ],
          specifications: [
            { label: 'Material', value: 'CuZn39Pb3 / IS 319 Grade 1 Brass' },
            { label: 'Types', value: 'Hex Nut, Check Nut, Dome Cap Nut, Knurled Nut, Wing Nut' },
            { label: 'Size Range', value: 'M3 to M50 (1/8" to 2")' },
            { label: 'Standards', value: 'DIN 934, DIN 439, DIN 1587, BS 3692' },
            { label: 'Finish', value: 'Natural, Electro-Tin, Nickel, Chrome' },
          ],
          applications: [
            'Electrical Switchgear & Cable Glands',
            'Sanitary & Plumbing Fittings',
            'Automotive & Machinery Assembly',
            'Marine & Outdoor Enclosures',
          ],
          hsnCode: '74153390',
          defaultRate: 28,
          isFeatured: true,
        },
      ],
    },
    {
      name: 'Electric Brass Components',
      slug: 'electric-brass-components',
      imageUrl: '/assets/img/category/thumb_ELE BRASS COMPONENT 1.webp',
      description:
        'High-conductivity brass terminals, neutral links, earth bars, switch contacts, and meter parts.',
      products: [
        {
          name: 'Electric Brass Components',
          slug: 'electric-brass-components',
          shortDescription:
            'High-conductivity brass electrical terminals, neutral links, earth bars, and switchgear components.',
          fullDescription:
            'Engineered for superior electrical conductivity and thermal stability, our Electric Brass Components are widely used in energy meters, MCBs, distribution boards, and panel boards.',
          images: [
            '/assets/img/category/thumb_ELE BRASS COMPONENT 1.webp',
            '/assets/img/slider/3. Brass Electrical Parts.webp',
          ],
          specifications: [
            { label: 'Material', value: 'High Conductivity Brass / Copper Alloy' },
            { label: 'Product Range', value: 'Terminal Blocks, Neutral Links, Earth Bars, Pin Contacts' },
            { label: 'Plating', value: 'Natural, Tin Plated, Silver Plated, Nickel Plated' },
            { label: 'Current Rating', value: '16A to 400A (Custom Designs)' },
          ],
          applications: [
            'MCB, RCCB & Distribution Boards',
            'Smart Energy Meters',
            'Industrial Control Panels',
            'Wiring Accessories & Sockets',
          ],
          hsnCode: '85389000',
          defaultRate: 35,
          isFeatured: true,
        },
      ],
    },
    {
      name: 'Brass Inserts',
      slug: 'brass-inserts',
      imageUrl: '/assets/img/category/thumb_BRASS INSERTS 2.webp',
      description:
        'Ultrasonic, heat-set, press-in, and molded-in knurled brass threaded inserts for plastic and wood.',
      products: [
        {
          name: 'Brass Inserts',
          slug: 'brass-inserts',
          shortDescription:
            'Knurled, ultrasonic, heat-stake, and molded-in brass threaded inserts for plastic, PPR, UPVC, and CPVC.',
          fullDescription:
            'Accuparts Metal Industries produces high-torque pull-out resistant Brass Inserts with diamond, straight, and helical knurling for injection molding and post-molding installation.',
          images: [
            '/assets/img/category/thumb_BRASS INSERTS 2.webp',
            '/assets/img/slider/4. Brass Inserts.webp',
          ],
          specifications: [
            { label: 'Material', value: 'Free Cutting Brass IS 319 / CZ121' },
            { label: 'Knurling', value: 'Diamond, Straight, Helical, Blind/Through Hole' },
            { label: 'Threads', value: 'M2 to M20 / UNC / UNF / BA' },
            { label: 'Finish', value: 'Natural Brass, Nickel, Tin' },
          ],
          applications: [
            'Plastic Injection Molded Enclosures',
            'PPR / CPVC / UPVC Pipe Fittings',
            'Automotive Interior Trims',
            'Consumer Electronics & Medical Devices',
          ],
          hsnCode: '74199990',
          defaultRate: 18,
          isFeatured: true,
        },
      ],
    },
    {
      name: 'Brass Fasteners',
      slug: 'brass-fasteners',
      imageUrl: '/assets/img/category/thumb_5 BRASS FASTENERS.webp',
      description:
        'Brass bolts, screws, studs, washers, and threaded rods manufactured to DIN and ISO standards.',
      products: [
        {
          name: 'Brass Fasteners',
          slug: 'brass-fasteners',
          shortDescription:
            'Corrosion-resistant brass hex bolts, machine screws, grub screws, washers, and threaded studs.',
          fullDescription:
            'Complete range of non-magnetic, rust-proof Brass Fasteners manufactured with cold forging and CNC precision turning for marine, electrical, and architectural hardware.',
          images: ['/assets/img/category/thumb_5 BRASS FASTENERS.webp'],
          specifications: [
            { label: 'Material', value: 'Brass CuZn37 / CuZn39Pb3 / Naval Brass' },
            { label: 'Types', value: 'Hex Bolts, Machine Screws, Washers, Studs' },
            { label: 'Size Range', value: 'M2 to M30 (Lengths up to 200mm)' },
            { label: 'Standards', value: 'DIN, ISO, BS, ANSI' },
          ],
          applications: [
            'Marine & Coastal Hardware',
            'Electrical Transformers',
            'Architectural & Sanitary Fittings',
            'Chemical Processing Equipment',
          ],
          hsnCode: '74153310',
          defaultRate: 32,
          isFeatured: true,
        },
      ],
    },
    {
      name: 'Brass Tube Inserts',
      slug: 'brass-tube-inserts',
      imageUrl: '/assets/img/category/thumb_TUBE INSERTS.webp',
      description:
        'Precision brass tube inserts and compression sleeves for pneumatic, hydraulic, and plumbing tubing.',
      products: [
        {
          name: 'Brass Tube Inserts',
          slug: 'brass-tube-inserts',
          shortDescription:
            'Heavy-duty brass tube inserts and stiffeners for nylon, PU, copper, and PEX tubing.',
          fullDescription:
            'Precision-machined Brass Tube Inserts prevent tube collapse under compression fittings, ensuring a tight, leak-free seal in high-pressure fluid and air lines.',
          images: ['/assets/img/category/thumb_TUBE INSERTS.webp'],
          specifications: [
            { label: 'Material', value: 'IS 319 Brass / DZR Brass' },
            { label: 'Tube OD Compatibility', value: '4mm to 28mm / 1/8" to 1"' },
            { label: 'Finish', value: 'Natural Bright Brass, Nickel Plated' },
          ],
          applications: [
            'Compression Pipe Fittings',
            'Air Brake & Pneumatic Tubing',
            'RO & Water Purifier Systems',
            'HVAC & Refrigeration Lines',
          ],
          hsnCode: '74122019',
          defaultRate: 22,
          isFeatured: false,
        },
      ],
    },
    {
      name: 'Brass Stand Offs',
      slug: 'brass-stand-off',
      imageUrl: '/assets/img/category/thumb_STAND OFF.webp',
      description:
        'Hexagonal male-female, female-female brass PCB spacers and standoffs for electronics and panels.',
      products: [
        {
          name: 'Brass Stand Offs',
          slug: 'brass-stand-off',
          shortDescription:
            'Hexagonal Male-Female and Female-Female Brass PCB Stand Offs & Spacers.',
          fullDescription:
            'Precision Hex Brass Stand Offs provide accurate spacing, electrical grounding, and secure mounting for PCBs, control panels, and electronic enclosures.',
          images: ['/assets/img/category/thumb_STAND OFF.webp'],
          specifications: [
            { label: 'Material', value: 'Free Cutting Brass / Nickel Plated Brass' },
            { label: 'Threads', value: 'M2, M2.5, M3, M4, M5, M6 / #4-40, #6-32' },
            { label: 'Body Length', value: '5mm to 100mm' },
            { label: 'Finish', value: 'Nickel Plated, Tin Plated, Natural Brass' },
          ],
          applications: [
            'PCB & Motherboard Mounting',
            'Telecom & Server Racks',
            'Medical & Test Instrumentation',
            'LED & Display Panels',
          ],
          hsnCode: '74199990',
          defaultRate: 15,
          isFeatured: false,
        },
      ],
    },
  ];

  for (let i = 0; i < catalog.length; i++) {
    const cat = catalog[i];
    const savedCat = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        imageUrl: cat.imageUrl,
        sortOrder: i + 1,
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        imageUrl: cat.imageUrl,
        seoTitle: `${cat.name} | Accuparts Metal Industries`,
        seoDescription: cat.description,
        sortOrder: i + 1,
        isActive: true,
      },
    });

    for (let j = 0; j < cat.products.length; j++) {
      const prod = cat.products[j];
      await prisma.product.upsert({
        where: { slug: prod.slug },
        update: {
          categoryId: savedCat.id,
          name: prod.name,
          shortDescription: prod.shortDescription,
          fullDescription: prod.fullDescription,
          images: prod.images,
          specifications: prod.specifications,
          applications: prod.applications,
          hsnCode: prod.hsnCode,
          defaultRate: prod.defaultRate,
          isFeatured: prod.isFeatured,
          sortOrder: i + 1,
        },
        create: {
          categoryId: savedCat.id,
          name: prod.name,
          slug: prod.slug,
          shortDescription: prod.shortDescription,
          fullDescription: prod.fullDescription,
          images: prod.images,
          specifications: prod.specifications,
          applications: prod.applications,
          hsnCode: prod.hsnCode,
          defaultRate: prod.defaultRate,
          gstRate: 18,
          seoTitle: `${prod.name} Manufacturer & Exporter | Accuparts Metal Industries`,
          seoDescription: prod.shortDescription,
          isFeatured: prod.isFeatured,
          isActive: true,
          sortOrder: i + 1,
        },
      });
    }
  }

  // 4. Sample Party for Billing Demo
  const existingParty = await prisma.party.findFirst();
  if (!existingParty) {
    await prisma.party.create({
      data: {
        name: 'Shree Brass Engineering Pvt Ltd',
        gstin: '24AABCS1234F1Z5',
        phone: '+91 98250 12345',
        email: 'purchase@shreebrass.example.com',
        address: 'GIDC Phase 2, Dared, Jamnagar, Gujarat',
        state: 'Gujarat',
        partyType: 'CUSTOMER',
      },
    });
  }

  // 5. Blogs (Exact slugs from accupartsmetal.com sitemap)
  const blogs = [
    {
      title: 'The Role of Precision in Brass Turned Parts: Why Quality Matters',
      slug: 'the-role-of-precision-in-brass-turned-parts-why-quality-matters',
      imageUrl: '/assets/img/slider/1. Brass Precision components.webp',
      excerpt:
        'Discover why micron-level dimensional accuracy and material consistency in brass turned parts are critical for electrical, automotive, and fluid control systems.',
      content: `Precision in brass turned parts is the foundation of reliable industrial assemblies. Even a slight deviation in thread pitch or outer diameter can cause fluid leaks, electrical arcing, or premature mechanical failure.

At Accuparts Metal Industries in Jamnagar, we manufacture brass turned components using certified free-cutting brass (IS 319 / CZ121) and high-speed CNC & multi-spindle automats. Every batch undergoes strict Go/No-Go thread gauge testing, profile projection, and plating thickness checks so our global OEM partners receive zero-defect parts every time.`,
    },
    {
      title: 'How Accupart Ensures High Precision in Brass Turned Parts',
      slug: 'how-accupart-ensures-high-precision-in-brass-turned-parts',
      imageUrl: '/assets/img/home/about3-1.jpg',
      excerpt:
        'A closer look at our 6-stage quality assurance workflow, spectrometer raw material verification, and CNC metrology in Jamnagar.',
      content: `Delivering consistent +/- 0.02 mm tolerances across bulk production runs requires more than modern machines—it demands a disciplined quality culture.

Our process begins with spectrometer chemical verification of incoming brass rods, followed by in-process statistical dimensional checks during CNC turning, knurling, and slotting. Before dispatch, finished parts undergo RoHS-compliant electroplating inspection and final 100% visual and gauge verification.`,
    },
    {
      title: 'Brass Fasteners: The Backbone of Industrial and Commercial Applications',
      slug: 'brass-fasteners-the-backbone-of-industrial-and-commercial-applications',
      imageUrl: '/assets/img/category/thumb_5 BRASS FASTENERS.webp',
      excerpt:
        'Why engineers prefer non-magnetic, corrosion-resistant brass bolts, nuts, screws, and washers for marine, electrical, and architectural hardware.',
      content: `Brass fasteners combine exceptional corrosion resistance, electrical conductivity, and non-magnetic properties with clean machinability. Unlike steel fasteners that rust in humid or coastal environments, brass nuts, bolts, and threaded studs maintain structural integrity for decades.

Accuparts Metal Industries supplies DIN, ISO, and BS standard brass fasteners as well as custom-engineered fasteners tailored to your exact drawings and surface finish requirements.`,
    },
    {
      title: 'Custom Brass Manufacturing: How Accupart Delivers Tailored Solutions',
      slug: 'custom-brass-manufacturing-how-accupart-delivers-tailored-solutions',
      imageUrl: '/assets/img/category/thumb_BRASS INSERTS 2.webp',
      excerpt:
        'From prototype samples to high-volume OEM exports, learn how we turn your CAD drawings into precision brass connectors, inserts, and standoffs.',
      content: `Standard catalog parts do not always fit specialized OEM equipment. Whether you need custom knurled brass inserts for injection molding, high-current electrical terminals, or specialized pneumatic tube inserts, our engineering team works directly from your 2D/3D CAD drawings or physical samples.

With rapid tooling setup, flexible MOQs, and custom finishes including Natural, Nickel, Tin, Chrome, and Silver plating, Accuparts Metal Industries is your reliable custom brass manufacturing partner.`,
    },
  ];

  for (const b of blogs) {
    await prisma.blog.upsert({
      where: { slug: b.slug },
      update: {
        title: b.title,
        excerpt: b.excerpt,
        content: b.content,
        imageUrl: b.imageUrl,
        seoTitle: `${b.title} | Accuparts Metal Industries`,
        seoDescription: b.excerpt,
      },
      create: {
        title: b.title,
        slug: b.slug,
        excerpt: b.excerpt,
        content: b.content,
        imageUrl: b.imageUrl,
        seoTitle: `${b.title} | Accuparts Metal Industries`,
        seoDescription: b.excerpt,
        isPublished: true,
      },
    });
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
