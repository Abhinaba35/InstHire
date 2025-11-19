import apiClient from '../lib/http.js';

const unwrap = (promise) => promise.then((response) => response.data);

export const registerUser = (payload) => unwrap(apiClient.post('/auth/register', payload));
export const loginUser = (payload) => unwrap(apiClient.post('/auth/login', payload));
export const registerWorker = (payload) => unwrap(apiClient.post('/worker/register', payload));

export const fetchTemplates = () => unwrap(apiClient.get('/templates'));

export const fetchMatches = (payload) => unwrap(apiClient.post('/matches', payload));

export const fetchFeed = (templateId, location = '') =>
  unwrap(apiClient.get(`/feed?templateId=${templateId}&location=${encodeURIComponent(location)}`));

export const sendVoiceCommand = (command, fallbackTemplateId) =>
  unwrap(apiClient.post('/voice', { command, fallbackTemplateId }));

export const updateCallStatus = (candidateId, status, note) =>
  unwrap(apiClient.post(`/call/${candidateId}/status`, { status, note }));

export const hireCandidate = (candidateId, templateId) =>
  unwrap(apiClient.post(`/hire/${candidateId}`, { templateId }));

export const createSpotCandidate = (payload) => unwrap(apiClient.post('/spot', payload));

export const createMassHirePlan = (payload) => unwrap(apiClient.post('/mass-hire', payload));

export const fetchWorkerProfile = () => unwrap(apiClient.get('/worker/profile'));

export const updateWorkerAvailability = (activeToday) =>
  unwrap(apiClient.patch('/worker/availability', { activeToday }));

export const fetchWorkerOffers = () => unwrap(apiClient.get('/worker/offers'));

export const updateWorkerOfferStatus = (offerId, status) =>
  unwrap(apiClient.patch(`/worker/offers/${offerId}`, { status }));

export const fetchMessages = (candidateId) => unwrap(apiClient.get(`/messages/${candidateId}`));

export const sendMessage = (candidateId, payload) =>
  unwrap(apiClient.post(`/messages/${candidateId}`, payload));

export const fetchEmployerOffers = () => unwrap(apiClient.get('/offers'));

export const sendAssistantPrompt = (persona, prompt) =>
  unwrap(apiClient.post('/chatbot', { persona, prompt }));

