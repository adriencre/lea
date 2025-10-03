import { PrismaClient } from '@prisma/client';
import { NEW_CASES_COLLECTION } from './new-cases-collection';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting complete seed with 20 new cases...');

  // Create all specialties
  const specialties = {
    cardiology: await prisma.specialty.upsert({
      where: { name: 'Cardiologie' },
      update: {},
      create: {
        name: 'Cardiologie',
        description: 'Maladies cardiovasculaires'
      }
    }),
    emergency: await prisma.specialty.upsert({
      where: { name: 'Urgences' },
      update: {},
      create: {
        name: 'Urgences',
        description: 'Médecine d\'urgence'
      }
    }),
    pediatrics: await prisma.specialty.upsert({
      where: { name: 'Pédiatrie' },
      update: {},
      create: {
        name: 'Pédiatrie',
        description: 'Médecine de l\'enfant'
      }
    }),
    pneumology: await prisma.specialty.upsert({
      where: { name: 'Pneumologie' },
      update: {},
      create: {
        name: 'Pneumologie',
        description: 'Maladies respiratoires'
      }
    }),
    gastroenterology: await prisma.specialty.upsert({
      where: { name: 'Gastro-entérologie' },
      update: {},
      create: {
        name: 'Gastro-entérologie',
        description: 'Maladies digestives'
      }
    }),
    neurology: await prisma.specialty.upsert({
      where: { name: 'Neurologie' },
      update: {},
      create: {
        name: 'Neurologie',
        description: 'Maladies neurologiques'
      }
    }),
    geriatrics: await prisma.specialty.upsert({
      where: { name: 'Gériatrie' },
      update: {},
      create: {
        name: 'Gériatrie',
        description: 'Médecine de la personne âgée'
      }
    }),
    psychiatry: await prisma.specialty.upsert({
      where: { name: 'Psychiatrie' },
      update: {},
      create: {
        name: 'Psychiatrie',
        description: 'Maladies psychiatriques'
      }
    })
  };

  console.log('✅ Created specialties');

  // Create all cases from the collection
  const createdCases = [];

  // Cardiology cases (3)
  for (const caseData of NEW_CASES_COLLECTION.cardiology) {
    const newCase = await prisma.case.create({
      data: {
        ...caseData,
        specialty_id: specialties.cardiology.specialty_id,
        antecedents: {
          create: caseData.antecedents
        }
      }
    });
    createdCases.push(newCase);
  }

  // Pneumology cases (3)
  for (const caseData of NEW_CASES_COLLECTION.pneumology) {
    const newCase = await prisma.case.create({
      data: {
        ...caseData,
        specialty_id: specialties.pneumology.specialty_id,
        antecedents: {
          create: caseData.antecedents
        }
      }
    });
    createdCases.push(newCase);
  }

  // Gastroenterology cases (3)
  for (const caseData of NEW_CASES_COLLECTION.gastroenterology) {
    const newCase = await prisma.case.create({
      data: {
        ...caseData,
        specialty_id: specialties.gastroenterology.specialty_id,
        antecedents: {
          create: caseData.antecedents
        }
      }
    });
    createdCases.push(newCase);
  }

  // Neurology cases (3)
  for (const caseData of NEW_CASES_COLLECTION.neurology) {
    const newCase = await prisma.case.create({
      data: {
        ...caseData,
        specialty_id: specialties.neurology.specialty_id,
        antecedents: {
          create: caseData.antecedents
        }
      }
    });
    createdCases.push(newCase);
  }

  // Emergency cases (3)
  for (const caseData of NEW_CASES_COLLECTION.emergency) {
    const newCase = await prisma.case.create({
      data: {
        ...caseData,
        specialty_id: specialties.emergency.specialty_id,
        antecedents: {
          create: caseData.antecedents
        }
      }
    });
    createdCases.push(newCase);
  }

  // Pediatrics cases (2)
  for (const caseData of NEW_CASES_COLLECTION.pediatrics) {
    const newCase = await prisma.case.create({
      data: {
        ...caseData,
        specialty_id: specialties.pediatrics.specialty_id,
        antecedents: {
          create: caseData.antecedents
        }
      }
    });
    createdCases.push(newCase);
  }

  // Geriatrics cases (2)
  for (const caseData of NEW_CASES_COLLECTION.geriatrics) {
    const newCase = await prisma.case.create({
      data: {
        ...caseData,
        specialty_id: specialties.geriatrics.specialty_id,
        antecedents: {
          create: caseData.antecedents
        }
      }
    });
    createdCases.push(newCase);
  }

  // Psychiatry cases (1)
  for (const caseData of NEW_CASES_COLLECTION.psychiatry) {
    const newCase = await prisma.case.create({
      data: {
        ...caseData,
        specialty_id: specialties.psychiatry.specialty_id,
        antecedents: {
          create: caseData.antecedents
        }
      }
    });
    createdCases.push(newCase);
  }

  // Create a test user
  const testUser = await prisma.user.upsert({
    where: { email: 'student@test.com' },
    update: {},
    create: {
      email: 'student@test.com',
      username: 'student',
      password_hash: 'password123', // In production, hash this!
      first_name: 'Étudiant',
      last_name: 'Test',
      role: 'student'
    }
  });

  console.log('✅ Seed completed successfully!');
  console.log(`Created ${Object.keys(specialties).length} specialties`);
  console.log(`Created ${createdCases.length} cases`);
  console.log(`Created user: ${testUser.email}`);
  
  // Summary by specialty
  console.log('\n📊 Cases by specialty:');
  console.log(`- Cardiologie: ${NEW_CASES_COLLECTION.cardiology.length} cases`);
  console.log(`- Pneumologie: ${NEW_CASES_COLLECTION.pneumology.length} cases`);
  console.log(`- Gastro-entérologie: ${NEW_CASES_COLLECTION.gastroenterology.length} cases`);
  console.log(`- Neurologie: ${NEW_CASES_COLLECTION.neurology.length} cases`);
  console.log(`- Urgences: ${NEW_CASES_COLLECTION.emergency.length} cases`);
  console.log(`- Pédiatrie: ${NEW_CASES_COLLECTION.pediatrics.length} cases`);
  console.log(`- Gériatrie: ${NEW_CASES_COLLECTION.geriatrics.length} cases`);
  console.log(`- Psychiatrie: ${NEW_CASES_COLLECTION.psychiatry.length} cases`);
  console.log(`\nTotal: ${createdCases.length} cases covering IFSI 2nd year curriculum`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });