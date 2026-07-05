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
  {
    name: "City of Phoenix Planning & Development Department",
    state: "AZ",
    county: "Maricopa",
    submissionMethod: "Online portal (SHAPE PHX / SolarAPP+)",
    portalUrl: "https://www.phoenix.gov/pdd",
    turnaroundDays: 15,
    requiresStructuralCalc: true,
    requiresFireSetback: true,
    usesSolarApp: true,
    notes:
      "Accepts SolarAPP+ for single-family and duplex residences only — apartments and commercial need a separate PDD commercial permit. Unusually, Phoenix Fire Department requires its own separate PV/battery permit in addition to the PDD building and electrical permit; this catches out-of-state installers off guard. Confirm APS vs SRP utility territory before submitting the interconnection application, since it varies by address within the metro.",
  },
  {
    name: "City of Houston Permitting Center",
    state: "TX",
    county: "Harris",
    submissionMethod: "Online portal (iPermits / SolarAPP+)",
    portalUrl: "https://www.houstonpermittingcenter.org",
    turnaroundDays: 10,
    requiresStructuralCalc: true,
    requiresFireSetback: true,
    usesSolarApp: true,
    notes:
      "Launched SolarAPP+ in mid-2024 and is currently the only AHJ in Texas using it. Projects in high windborne-debris zones (140mph+ design wind speed) are not eligible for SolarAPP+ and must go through traditional plan review instead. Systems over 10kW require a Texas PE-sealed structural letter. Separate interconnection application required directly with CenterPoint Energy.",
  },
  {
    name: "City of Jacksonville Building Inspection Division",
    state: "FL",
    county: "Duval",
    submissionMethod: "Online portal",
    portalUrl: "https://www.coj.net",
    turnaroundDays: 8,
    requiresStructuralCalc: true,
    requiresFireSetback: true,
    usesSolarApp: false,
    notes:
      "Florida Building Code requires wind-uplift structural calculations on every submission due to hurricane risk — this is non-negotiable regardless of system size. Standard review completes in 5-10 business days for a complete application, but incomplete submissions (missing structural docs is the most common cause) can add another 1-2 weeks. Separate interconnection application required with JEA, the municipal utility.",
  },
  {
    name: "Mecklenburg County Code Enforcement (Charlotte)",
    state: "NC",
    county: "Mecklenburg",
    submissionMethod: "Online portal",
    portalUrl: "https://www.mecknc.gov",
    turnaroundDays: 14,
    requiresStructuralCalc: true,
    requiresFireSetback: false,
    usesSolarApp: false,
    notes:
      "Most North Carolina AHJs, including Mecklenburg County, still enforce the 2020 NEC with state amendments — statewide adoption of the 2023 NEC has been on indefinite delay, so do not assume newer code editions will be accepted without confirming directly with the jurisdiction first.",
  },
  {
    name: "City of San Diego Development Services Department",
    state: "CA",
    county: "San Diego",
    submissionMethod: "Online portal (Citizen Access / SolarAPP+)",
    portalUrl: "https://www.sandiego.gov/development-services",
    turnaroundDays: 3,
    requiresStructuralCalc: true,
    requiresFireSetback: true,
    usesSolarApp: true,
    notes:
      "Rising permit volume has pushed San Diego from same-day to roughly a one-week turnaround for standard residential systems, though SolarAPP+-eligible projects can still get faster treatment. Systems over 10kW typically need a PE stamp. Properties in historic districts face an additional 2-4 week Planning Department review layered on top of the standard timeline — flag this early with the homeowner.",
  },
  {
    name: "City of Las Vegas Building Department",
    state: "NV",
    county: "Clark",
    submissionMethod: "Online portal (Citizen Portal)",
    portalUrl: "https://www.lasvegasnevada.gov",
    turnaroundDays: 1,
    requiresStructuralCalc: false,
    requiresFireSetback: true,
    usesSolarApp: false,
    notes:
      "Not on SolarAPP+, but still one of the fastest AHJs in the country for standard rooftop residential — licensed electrical contractors can get same-day, sometimes near-instant, online approval and no structural review is required for standard installs. Critical trap for out-of-state installers: the City of Las Vegas and unincorporated Clark County are two entirely separate permitting jurisdictions with different portals — confirm which one the property actually falls under before submitting. Systems with batteries or ballasted (non-penetrating) mounts are not eligible for the fast-track path and require full plan review instead.",
  },
  {
    name: "City of Chicago Department of Buildings",
    state: "IL",
    county: "Cook",
    submissionMethod: "Online portal (Easy Permit Process / E-Plan)",
    portalUrl: "https://www.chicago.gov/city/en/depts/bldgs.html",
    turnaroundDays: 3,
    requiresStructuralCalc: true,
    requiresFireSetback: false,
    usesSolarApp: false,
    notes:
      "Not on SolarAPP+. Rooftop systems up to 13.44kW qualify for the Easy Permit Process (EPP) with same-day-to-a-few-days approval; anything larger or non-standard goes to Standard Plan Review, which typically runs 2-4 weeks for residential. Every submission, regardless of size, needs structural documentation stamped by an Illinois-licensed architect or structural engineer — there is no small-system exemption from this. A separate ComEd interconnection application is required after permit approval.",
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
