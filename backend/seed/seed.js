const { Client } = require('pg')
require('dotenv').config()

const password = process.env.DATABASE_PASSWORD

if (!password) {
  console.error("Error: DATABASE_PASSWORD environment variable is not set.")
  process.exit(1)
}

const config = {
  user: process.env.DATABASE_USERNAME,
  host: process.env.DATABASE_HOST,
  database: process.env.DATABASE_NAME,
  password: password,
  port: process.env.DATABASE_PORT,
}

const client = new Client(config)


const universities = [
  {
    name: 'Stanford Graduate School of Business',
    city: 'Stanford',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 6.8, avg_gmat: 738, avg_gpa: 3.77, avg_work_exp: 5.0 }
  },
  {
    name: 'Harvard Business School',
    city: 'Boston',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 11.2, avg_gmat: 730, avg_gpa: 3.70, avg_work_exp: 5.0 }
  },
  {
    name: 'Wharton School (University of Pennsylvania)',
    city: 'Philadelphia',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 13.6, avg_gmat: 727, avg_gpa: 3.68, avg_work_exp: 5.1 }
  },
  {
    name: 'Columbia Business School',
    city: 'New York',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 15.1, avg_gmat: 725, avg_gpa: 3.65, avg_work_exp: 5.3 }
  },
  {
    name: 'MIT Sloan School of Management',
    city: 'Cambridge',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 14.5, avg_gmat: 730, avg_gpa: 3.72, avg_work_exp: 5.4 }
  },
  {
    name: 'Chicago Booth School of Business',
    city: 'Chicago',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 23.7, avg_gmat: 726, avg_gpa: 3.66, avg_work_exp: 5.2 }
  },
  {
    name: 'Northwestern Kellogg School of Management',
    city: 'Evanston',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 24.2, avg_gmat: 724, avg_gpa: 3.64, avg_work_exp: 5.3 }
  },
  {
    name: 'Yale School of Management',
    city: 'New Haven',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 16.5, avg_gmat: 728, avg_gpa: 3.70, avg_work_exp: 5.1 }
  },
  {
    name: 'UC Berkeley Haas School of Business',
    city: 'Berkeley',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 21.8, avg_gmat: 723, avg_gpa: 3.67, avg_work_exp: 5.4 }
  },
  {
    name: 'NYU Stern School of Business',
    city: 'New York',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 25.3, avg_gmat: 722, avg_gpa: 3.65, avg_work_exp: 5.2 }
  },
  {
    name: 'Dartmouth Tuck School of Business',
    city: 'Hanover',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 26.7, avg_gmat: 720, avg_gpa: 3.68, avg_work_exp: 5.0 }
  },
  {
    name: 'UCLA Anderson School of Management',
    city: 'Los Angeles',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 22.4, avg_gmat: 721, avg_gpa: 3.66, avg_work_exp: 5.3 }
  },
  {
    name: 'Cornell Johnson Graduate School of Management',
    city: 'Ithaca',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 27.1, avg_gmat: 719, avg_gpa: 3.64, avg_work_exp: 5.1 }
  },
  {
    name: 'Michigan Ross School of Business',
    city: 'Ann Arbor',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 28.5, avg_gmat: 718, avg_gpa: 3.65, avg_work_exp: 5.2 }
  },
  {
    name: 'Virginia Darden School of Business',
    city: 'Charlottesville',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 29.3, avg_gmat: 717, avg_gpa: 3.67, avg_work_exp: 5.0 }
  },
  {
    name: 'INSEAD',
    city: 'Fontainebleau',
    country: 'France',
    program: { type: 'MBA', acceptance_rate: 30.2, avg_gmat: 710, avg_gpa: 3.60, avg_work_exp: 6.0 }
  },
  {
    name: 'London Business School',
    city: 'London',
    country: 'UK',
    program: { type: 'MBA', acceptance_rate: 31.5, avg_gmat: 708, avg_gpa: 3.62, avg_work_exp: 6.1 }
  },
  {
    name: 'University of South Florida',
    city: 'Tampa',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 87.73, avg_gmat: 373, avg_gpa: 2.37, avg_work_exp: 3.0 }
  },
  {
    name: 'University of California - Davis',
    city: 'Davis',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 86.69, avg_gmat: 264, avg_gpa: 2.45, avg_work_exp: 2.5 }
  },
  {
    name: 'CUNY Bernard M. Baruch College',
    city: 'New York',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 87.72, avg_gmat: 627, avg_gpa: 2.24, avg_work_exp: 4.0 }
  },
  {
    name: 'University of Texas at Dallas (Jindal)',
    city: 'Richardson',
    country: 'USA',
    program: { type: 'MBA', acceptance_rate: 65.0, avg_gmat: 650, avg_gpa: 3.40, avg_work_exp: 5.5 }
  },
  {
    name: 'University of Toronto - Rotman',
    city: 'Toronto',
    country: 'Canada',
    program: { type: 'MBA', acceptance_rate: 40.0, avg_gmat: 670, avg_gpa: 3.50, avg_work_exp: 5.0 }
  },
  {
    name: 'IE Business School',
    city: 'Madrid',
    country: 'Spain',
    program: { type: 'MBA', acceptance_rate: 33.4, avg_gmat: 703, avg_gpa: 3.56, avg_work_exp: 5.7 }
  },
  {
    name: 'HEC Paris',
    city: 'Paris',
    country: 'France',
    program: { type: 'MBA', acceptance_rate: 34.1, avg_gmat: 700, avg_gpa: 3.60, avg_work_exp: 6.2 }
  }
];

async function run() {
  try {
    await client.connect()
    console.log('Connected to PostgreSQL via pgAdmin settings')

    for (let u of universities) {
      const uni = await client.query(
        'INSERT INTO universities (name, city, country) VALUES ($1, $2, $3) RETURNING id',
        [u.name, u.city, u.country]
      )
      const id = uni.rows[0].id
      await client.query(
        'INSERT INTO programs (university_id, program_type, acceptance_rate, avg_gmat, avg_gpa) VALUES ($1, $2, $3, $4, $5)',
        [id, u.program.type, u.program.acceptance_rate, u.program.avg_gmat, u.program.avg_gpa]
      )
    }

    console.log('Seeding completed successfully.')
  } catch (err) {
    console.error('Error seeding database:', err)
  } finally {
    await client.end()
  }
}

run()