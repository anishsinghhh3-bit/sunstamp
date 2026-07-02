// SunStamp — AHJ Seed Data
// This is the starting point of your data moat. Run with: npx prisma db seed
// Add more AHJs over time — that's literally the product.

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const ahjs = [
  {
    name: "City of Austin Development Services Department",
    state: "TX",
    county: "Travis",
    submissionMethod: "Online portal (Austin Build + Connect)",
    portalUrl: "https://abc.austintexas.gov",
    turnaroundDays: 15,
    requiresStructuralCalc: true,
    requiresFireSetback: true,
    usesSolarApp: true,
    notes:
      "Adopted SolarAPP+ in 2022. Standard residential PV under 25kW can be auto-approved same-day if it meets prescriptive requirements. Larger or non-standard systems go through plan review.",
  },
  {
    name: "Los Angeles Department of Building and Safety",
    state: "CA",
    county: "Los Angeles",
    submissionMethod: "Online portal (LADBS eSubmit / SolarAPP+)",
    portalUrl: "https://www.ladbs.org",
    turnaroundDays: 20,
    requiresStructuralCalc: true,
    requiresFireSetback: true,
    usesSolarApp: true,
    notes:
      "One of the highest-volume AHJs in the country. Requires a separate electrical permit alongside the building permit. Title 24 energy compliance documentation required.",
  },
  {
    name: "Maricopa County Planning and Development",
    state: "AZ",
    county: "Maricopa",
    submissionMethod: "Online portal",
    portalUrl: "https://www.maricopa.gov/planning",
    turnaroundDays: 10,
    requiresStructuralCalc: true,
    requiresFireSetback: false,
    usesSolarApp: false,
    notes:
      "No SolarAPP+ adoption yet as of 2025. Standard plan review process, typically fast relative to other counties this size due to high volume.",
  },
  {
    name: "Miami-Dade County Building Department",
    state: "FL",
    county: "Miami-Dade",
    submissionMethod: "Online portal (Miami-Dade eLicense/ePlan)",
    portalUrl: "https://www.miamidade.gov/permits",
    turnaroundDays: 25,
    requiresStructuralCalc: true,
    requiresFireSetback: true,
    usesSolarApp: false,
    notes:
      "Notoriously strict wind-load structural requirements due to hurricane code (High Velocity Hurricane Zone). Expect longer review times and possible resubmissions for structural calcs.",
  },
  {
    name: "City of Denver Community Planning and Development",
    state: "CO",
    county: "Denver",
    submissionMethod: "Online portal (Denver ePermits / SolarAPP+)",
    portalUrl: "https://www.denvergov.org/permits",
    turnaroundDays: 12,
    requiresStructuralCalc: true,
    requiresFireSetback: true,
    usesSolarApp: true,
    notes:
      "SolarAPP+ adopted for standard residential systems. Snow load calculations required as part of structural review in most cases.",
  },
  {
    name: "City of San Antonio Development Services",
    state: "TX",
    county: "Bexar",
    submissionMethod: "Online portal",
    portalUrl: "https://www.sanantonio.gov/dsd",
    turnaroundDays: 14,
    requiresStructuralCalc: true,
    requiresFireSetback: true,
    usesSolarApp: false,
    notes:
      "Standard plan review. No SolarAPP+ as of last check — worth re-verifying periodically since adoption changes.",
  },
  {
    name: "Cobb County Community Development",
    state: "GA",
    county: "Cobb",
    submissionMethod: "In person or online portal",
    portalUrl: "https://www.cobbcounty.org",
    turnaroundDays: 21,
    requiresStructuralCalc: true,
    requiresFireSetback: false,
    usesSolarApp: false,
    notes:
      "Smaller AHJ, slower turnaround due to limited plan review staff. Good example of a mid-size jurisdiction where a permit runner's time is heavily spent waiting in line.",
  },
];

async function main() {
  console.log("Seeding AHJ data...");

  for (const ahj of ahjs) {
    const existing = await prisma.aHJ.findFirst({
      where: { name: ahj.name, state: ahj.state },
    });

    if (existing) {
      await prisma.aHJ.update({ where: { id: existing.id }, data: ahj });
    } else {
      await prisma.aHJ.create({ data: ahj });
    }
  }

  console.log(`Seeded ${ahjs.length} AHJs.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
