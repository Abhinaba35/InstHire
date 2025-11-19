const dayjs = require('dayjs');

const locationMatch = (candidateLocation = '', requested = '') => {
  if (!requested) return true;
  return candidateLocation.toLowerCase().includes(requested.toLowerCase());
};

const educationMatch = (education = '', requested = '') => {
  if (!requested) return true;
  return education.toLowerCase().includes(requested.toLowerCase());
};

const scoreCandidate = (candidate, { templateId, location, filters = {} }) => {
  let score = 0;

  if (candidate.roleTemplateId === templateId) score += 40;
  if (locationMatch(candidate.location, location)) score += 18;
  if (educationMatch(candidate.education, filters.education)) score += 8;
  if (filters.minExperience && candidate.experienceYears >= filters.minExperience) score += 10;
  if (candidate.isActivelyLooking) score += 10;
  if (candidate.status === 'available') score += 6;

  const lastStatusMinutes = dayjs().diff(dayjs(candidate.lastStatusAt), 'minute');
  if (lastStatusMinutes < 120) score += 4;

  return score + Math.random() * 5;
};

const getMatches = (candidates, options = {}) =>
  candidates
    .map((candidate) => ({
      candidate,
      score: scoreCandidate(candidate, options),
    }))
    .filter(({ score }) => score > 15)
    .sort((a, b) => b.score - a.score)
    .slice(0, options.limit || 8)
    .map(({ candidate, score }) => ({ ...candidate, score: Math.round(score) }));

const buildFeedBuckets = (candidates, { templateId, location }) => {
  const now = dayjs();
  const newNearby = candidates
    .filter(
      (cand) =>
        cand.roleTemplateId === templateId &&
        cand.isActivelyLooking &&
        locationMatch(cand.location, location) &&
        now.diff(dayjs(cand.lastStatusAt), 'minute') < 180,
    )
    .slice(0, 5);

  const lookingToday = candidates
    .filter((cand) => cand.isActivelyLooking && cand.status === 'available')
    .slice(0, 5);

  const similarApplicants = candidates
    .filter((cand) => cand.roleTemplateId === templateId && !cand.isActivelyLooking)
    .slice(0, 5);

  return {
    newNearby,
    lookingToday,
    similarApplicants,
  };
};

module.exports = {
  getMatches,
  buildFeedBuckets,
};


