const buildOfferMessage = (candidate, template, startDate = 'tomorrow') => {
  const salary = candidate.salaryExpectation || template.salaryRange.max;
  return `Hi ${candidate.name}, welcome aboard! You are confirmed as ${template.name} at ₹${salary}/month. Shift: ${template.workHours}. Please report ${startDate} with originals + 2 photos. Reply YES to lock it in.`;
};

const buildJobDescription = (template) => {
  const duties = [
    `Salary band auto-set between ₹${template.salaryRange.min} - ₹${template.salaryRange.max}.`,
    `Core hours: ${template.workHours}.`,
    `Must-have skills: ${template.recommendedSkills.join(', ')}.`,
    `Perks: ${template.perks.join(', ')}.`,
    `Daily responsibilities: ${template.autoSummary}`,
  ];

  return `JD • ${template.name}\n${duties.join('\n- ')}`;
};

module.exports = {
  buildOfferMessage,
  buildJobDescription,
};


