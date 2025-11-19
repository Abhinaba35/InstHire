const roleKeywords = {
  delivery: ['delivery', 'rider', 'fleet', 'boy'],
  retail: ['retail', 'store', 'sales girl', 'cashier'],
  housekeeping: ['housekeeping', 'cleaning', 'salon', 'room'],
  kitchen: ['kitchen', 'helper', 'cook', 'chef'],
  sales: ['sales', 'promoter', 'helper', 'field'],
};

const findRoleFromText = (command = '') => {
  const lower = command.toLowerCase();
  return (
    Object.entries(roleKeywords).find(([, phrases]) =>
      phrases.some((phrase) => lower.includes(phrase)),
    )?.[0] || null
  );
};

const extractLocation = (command = '') => {
  const match = command.match(/in\s+([a-z\s]+)/i);
  if (match && match[1]) {
    return match[1].trim();
  }
  return '';
};

const extractEducation = (command = '') => {
  if (command.toLowerCase().includes('10th')) return '10th';
  if (command.toLowerCase().includes('12th')) return '12th';
  if (command.toLowerCase().includes('puc')) return 'PUC';
  if (command.toLowerCase().includes('degree')) return 'degree';
  return '';
};

const parseVoiceCommand = (command) => ({
  templateId: findRoleFromText(command),
  location: extractLocation(command),
  filters: {
    education: extractEducation(command),
  },
});

module.exports = parseVoiceCommand;


