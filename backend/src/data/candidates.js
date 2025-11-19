const dayjs = require('dayjs');
const Candidate = require('../models/Candidate');

const now = dayjs();

const seedCandidates = [
  {
    name: 'Kiran R',
    roleTemplateId: 'delivery',
    experienceYears: 3,
    location: 'JP Nagar',
    education: 'PUC',
    salaryExpectation: 20000,
    lastActiveMinutes: 18,
    readyFrom: 'Today evening',
    languages: ['Kannada', 'Hindi'],
    badges: ['Background Verified', 'Own Bike'],
    phone: '+91 98801 11122',
    tags: ['Night shift ok', 'Knows Whitefield'],
    isActivelyLooking: true,
  },
  {
    name: 'Lakshmi Devi',
    roleTemplateId: 'housekeeping',
    experienceYears: 4,
    location: 'BTM Layout',
    education: '10th Pass',
    salaryExpectation: 16500,
    lastActiveMinutes: 5,
    readyFrom: 'Tomorrow 7 AM',
    languages: ['Kannada', 'Tamil'],
    badges: ['Hotels', 'Female only'],
    phone: '+91 97411 20031',
    tags: ['Spa ready', 'Salon experience'],
    isActivelyLooking: true,
  },
  {
    name: 'Mohammed Irfan',
    roleTemplateId: 'kitchen',
    experienceYears: 5,
    location: 'Koramangala',
    education: '12th Pass',
    salaryExpectation: 21000,
    lastActiveMinutes: 42,
    readyFrom: 'Immediate',
    languages: ['Hindi', 'English'],
    badges: ['FSSAI trained', 'Non-veg ok'],
    phone: '+91 99867 44002',
    tags: ['Cloud kitchen', 'Inventory prep'],
    isActivelyLooking: false,
  },
  {
    name: 'Nisha P',
    roleTemplateId: 'retail',
    experienceYears: 2,
    location: 'Indiranagar',
    education: 'B.Com',
    salaryExpectation: 19000,
    lastActiveMinutes: 9,
    readyFrom: 'Weekend',
    languages: ['English', 'Hindi'],
    badges: ['POS Expert', 'Fashion'],
    phone: '+91 96113 78855',
    tags: ['Luxury store', 'Leads WhatsApp'],
    isActivelyLooking: true,
  },
  {
    name: 'Ravi Teja',
    roleTemplateId: 'sales',
    experienceYears: 6,
    location: 'Whitefield',
    education: 'BBA',
    salaryExpectation: 24000,
    lastActiveMinutes: 60,
    readyFrom: 'Tomorrow afternoon',
    languages: ['Telugu', 'English'],
    badges: ['Enterprise sales', 'Two wheeler'],
    phone: '+91 80950 22145',
    tags: ['Retail activations'],
    isActivelyLooking: false,
  },
  {
    name: 'Harsha Nayak',
    roleTemplateId: 'delivery',
    experienceYears: 1,
    location: 'HSR Layout',
    education: '10th Pass',
    salaryExpectation: 17000,
    lastActiveMinutes: 2,
    readyFrom: 'Immediate',
    languages: ['Kannada'],
    badges: ['Fast onboarding'],
    phone: '+91 73491 12345',
    tags: ['Day shift', 'WhatsApp only'],
    isActivelyLooking: true,
  },
  {
    name: 'Ananya Rao',
    roleTemplateId: 'retail',
    experienceYears: 3,
    location: 'Malleshwaram',
    education: 'PUC',
    salaryExpectation: 18500,
    lastActiveMinutes: 27,
    readyFrom: 'Within 48 hrs',
    languages: ['Kannada', 'English'],
    badges: ['Electronics', 'Inventory'],
    phone: '+91 90527 90014',
    tags: ['Festive shift ok'],
    isActivelyLooking: true,
  },
  {
    name: 'Sudeep K',
    roleTemplateId: 'kitchen',
    experienceYears: 7,
    location: 'Hebbal',
    education: 'Diploma in Hotel Mgmt',
    salaryExpectation: 23000,
    lastActiveMinutes: 75,
    readyFrom: 'Next Monday',
    languages: ['Kannada', 'English'],
    badges: ['5-star exp', 'Trainer'],
    phone: '+91 99012 55443',
    tags: ['Sous chef ready'],
    isActivelyLooking: false,
  },
  {
    name: 'Priya Das',
    roleTemplateId: 'housekeeping',
    experienceYears: 2,
    location: 'Yelahanka',
    education: '12th Pass',
    salaryExpectation: 15000,
    lastActiveMinutes: 15,
    readyFrom: 'Day after tomorrow',
    languages: ['Hindi', 'English'],
    badges: ['Guest house', 'Night shift'],
    phone: '+91 90351 66700',
    tags: ['Couple friendly'],
    isActivelyLooking: true,
  },
  {
    name: 'Santosh R',
    roleTemplateId: 'sales',
    experienceYears: 4,
    location: 'JP Nagar',
    education: 'PUC',
    salaryExpectation: 20000,
    lastActiveMinutes: 6,
    readyFrom: 'Same day',
    languages: ['Kannada', 'Hindi'],
    badges: ['Field warrior', 'QR campaigns'],
    phone: '+91 96118 44321',
    tags: ['Bike ready'],
    isActivelyLooking: true,
  },
  {
    name: 'Deepika Anil',
    roleTemplateId: 'retail',
    experienceYears: 5,
    location: 'Banashankari',
    education: 'BSc',
    salaryExpectation: 21000,
    lastActiveMinutes: 12,
    readyFrom: 'Immediate',
    languages: ['Kannada', 'English'],
    badges: ['Jewellery', 'Lead capture'],
    phone: '+91 99160 44411',
    tags: ['Weekends only'],
    isActivelyLooking: false,
  },
  {
    name: 'Vikas J',
    roleTemplateId: 'delivery',
    experienceYears: 4,
    location: 'Electronic City',
    education: 'PUC',
    salaryExpectation: 19500,
    lastActiveMinutes: 31,
    readyFrom: 'Tonight',
    languages: ['Kannada', 'Hindi'],
    badges: ['EV familiar', 'Night owl'],
    phone: '+91 97890 12388',
    tags: ['COD expert'],
    isActivelyLooking: true,
  },
];

const normalizeCandidate = (doc) => {
  if (!doc) return null;
  const candidateObj = doc.toObject ? doc.toObject() : doc;
  const { _id, __v, ...rest } = candidateObj;
  return { id: _id?.toString() || rest.id, ...rest };
};

const seedPayload = seedCandidates.map((person) => ({
  status: 'available',
  lastStatusNote: '',
  lastStatusAt: now.subtract(person.lastActiveMinutes, 'minute').toDate(),
  ...person,
}));

const ensureSeedCandidates = async () => {
  const count = await Candidate.countDocuments();
  if (count === 0) {
    await Candidate.insertMany(seedPayload);
  }
};

const getCandidateById = async (id) => normalizeCandidate(await Candidate.findById(id).lean());

const getCandidateByUserId = async (userId) =>
  normalizeCandidate(await Candidate.findOne({ userId }).lean());

const listCandidates = async (filter = {}) => {
  const docs = await Candidate.find(filter).lean();
  return docs.map((doc) => normalizeCandidate(doc));
};

const randomPhone = () => `+91 9${Math.floor(100000000 + Math.random() * 900000000)}`;

const createOrUpdateCandidate = async ({
  candidateId,
  userId,
  name,
  roleTemplateId,
  location,
  education,
  experienceYears = 0,
  salaryExpectation,
  source = 'qr',
  phone,
  badges = [],
  tags = [],
}) => {
  const payload = {
    userId,
    name,
    roleTemplateId,
    location: location || 'Unknown',
    education: education || 'Not shared',
    experienceYears,
    salaryExpectation: salaryExpectation || 0,
    lastActiveMinutes: 1,
    readyFrom: 'Immediate',
    languages: ['Kannada'],
    badges: badges.length ? badges : [source === 'qr' ? 'QR walk-in' : 'Referred'],
    phone: phone || randomPhone(),
    tags: tags.length ? tags : ['Spot applicant'],
    isActivelyLooking: true,
  };

  let candidateDoc;
  if (candidateId) {
    candidateDoc = await Candidate.findByIdAndUpdate(
      candidateId,
      { ...payload, lastStatusNote: 'Profile updated', lastStatusAt: new Date() },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );
  } else if (userId) {
    candidateDoc = await Candidate.findOneAndUpdate(
      { userId },
      {
        ...payload,
        lastStatusNote: source === 'qr' ? 'Added via QR spot-hiring' : 'Created via dashboard',
        lastStatusAt: new Date(),
      },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );
  } else {
    candidateDoc = await Candidate.create({
      ...payload,
      status: 'new',
      lastStatusNote: source === 'qr' ? 'Added via QR spot-hiring' : 'Created via dashboard',
      lastStatusAt: new Date(),
    });
  }

  return normalizeCandidate(candidateDoc);
};

const markStatus = (candidateId, status, note = '') =>
  Candidate.findByIdAndUpdate(
    candidateId,
    { status, lastStatusNote: note, lastStatusAt: new Date() },
    { new: true },
  )
    .lean()
    .then((doc) => normalizeCandidate(doc));

module.exports = {
  ensureSeedCandidates,
  getCandidateById,
  getCandidateByUserId,
  listCandidates,
  createOrUpdateCandidate,
  markStatus,
  normalizeCandidate,
};

