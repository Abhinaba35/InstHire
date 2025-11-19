import { useEffect, useRef, useState } from 'react';
import Sidebar from '../components/Sidebar.jsx';
import RoleTemplateGrid from '../components/RoleTemplateGrid.jsx';
import MatchedCandidates from '../components/MatchedCandidates.jsx';
import DailyFeed from '../components/DailyFeed.jsx';
import VoiceConsole from '../components/VoiceConsole.jsx';
import CallOutcomeSheet from '../components/CallOutcomeSheet.jsx';
import OfferPanel from '../components/OfferPanel.jsx';
import SpotHireModal from '../components/SpotHireModal.jsx';
import MassHireWidget from '../components/MassHireWidget.jsx';
import Skeleton from '../components/Skeleton.jsx';
import ChatDrawer from '../components/ChatDrawer.jsx';
import AssistantDrawer from '../components/AssistantDrawer.jsx';
import {
  fetchTemplates,
  fetchMatches,
  fetchFeed,
  sendVoiceCommand,
  updateCallStatus,
  hireCandidate,
  createSpotCandidate,
  createMassHirePlan,
  fetchEmployerOffers,
} from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import useSocket from '../hooks/useSocket.js';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const socket = useSocket(user);
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [matches, setMatches] = useState([]);
  const [feed, setFeed] = useState(null);
  const [systemMessage, setSystemMessage] = useState('');
  const [callCandidate, setCallCandidate] = useState(null);
  const [offerPayload, setOfferPayload] = useState(null);
  const [spotOpen, setSpotOpen] = useState(false);
  const [massSuggestions, setMassSuggestions] = useState([]);
  const [selectedOffers, setSelectedOffers] = useState([]);
  const [selectedLoading, setSelectedLoading] = useState(false);
  const [loading, setLoading] = useState({
    matches: false,
    feed: false,
    call: false,
    spot: false,
    voice: false,
    mass: false,
  });
  const [voiceState, setVoiceState] = useState({
    listening: false,
    transcript: '',
    result: null,
    error: '',
  });
  const [hireInProgress, setHireInProgress] = useState('');
  const [activeSection, setActiveSection] = useState('role-templates');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatContext, setChatContext] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const templateList = await fetchTemplates();
        setTemplates(templateList);
        setSelectedTemplate(templateList[0]);
      } catch (error) {
        setSystemMessage(error.message);
      }
    };
    bootstrap();
  }, []);

  const loadMatches = async (templateId, overrides = {}) => {
    if (!templateId) return;
    setLoading((prev) => ({ ...prev, matches: true }));
    try {
      const response = await fetchMatches({
        templateId,
        location: overrides.location || '',
        filters: overrides.filters || {},
      });
      setMatches(response.matches);
    } catch (error) {
      setSystemMessage(error.message);
    } finally {
      setLoading((prev) => ({ ...prev, matches: false }));
    }
  };

  const loadFeed = async (templateId) => {
  const loadSelectedOffers = async () => {
    setSelectedLoading(true);
    try {
      const response = await fetchEmployerOffers();
      setSelectedOffers(response.offers || []);
    } catch (error) {
      setSystemMessage(error.message);
    } finally {
      setSelectedLoading(false);
    }
  };

  useEffect(() => {
    loadSelectedOffers();
  }, []);

    if (!templateId) return;
    setLoading((prev) => ({ ...prev, feed: true }));
    try {
      const response = await fetchFeed(templateId);
      setFeed(response.feed);
    } catch (error) {
      setSystemMessage(error.message);
    } finally {
      setLoading((prev) => ({ ...prev, feed: false }));
    }
  };

  useEffect(() => {
    if (!selectedTemplate) return;
    loadMatches(selectedTemplate.id);
    loadFeed(selectedTemplate.id);
    const interval = setInterval(() => loadFeed(selectedTemplate.id), 25000);
    return () => clearInterval(interval);
  }, [selectedTemplate]);

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setVoiceState((prev) => ({ ...prev, listening: false }));
  };

  const runVoiceCommand = async (transcript) => {
    if (!transcript) return;
    setLoading((prev) => ({ ...prev, voice: true }));
    try {
      const response = await sendVoiceCommand(transcript, selectedTemplate?.id);
      const templateFromVoice = templates.find((tpl) => tpl.id === response.parsed.templateId);
      if (templateFromVoice) {
        setSelectedTemplate(templateFromVoice);
      }
      setVoiceState((prev) => ({ ...prev, result: response.parsed, transcript }));
      setMatches(response.matches);
      setSystemMessage('Voice filters applied');
    } catch (error) {
      setVoiceState((prev) => ({ ...prev, error: error.message }));
    } finally {
      setLoading((prev) => ({ ...prev, voice: false }));
    }
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceState((prev) => ({ ...prev, error: 'Voice search not supported on this browser' }));
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(' ');
      setVoiceState((prev) => ({ ...prev, transcript, error: '' }));
      if (event.results[0].isFinal) {
        stopListening();
        runVoiceCommand(transcript);
      }
    };
    recognition.onerror = (event) => {
      setVoiceState((prev) => ({ ...prev, error: event.error }));
      stopListening();
    };
    recognition.onend = () => stopListening();
    recognition.start();
    recognitionRef.current = recognition;
    setVoiceState((prev) => ({ ...prev, listening: true, transcript: '', error: '' }));
  };

  const handleStatusUpdate = async (status, note) => {
    if (!callCandidate) return;
    setLoading((prev) => ({ ...prev, call: true }));
    try {
      const { candidate } = await updateCallStatus(callCandidate.id, status, note);
      setMatches((prev) => prev.map((item) => (item.id === candidate.id ? candidate : item)));
      setSystemMessage('Status synced');
      setCallCandidate(null);
    } catch (error) {
      setSystemMessage(error.message);
    } finally {
      setLoading((prev) => ({ ...prev, call: false }));
    }
  };

  const handleHire = async (candidate) => {
    setHireInProgress(candidate.id);
    try {
      const payload = await hireCandidate(candidate.id, selectedTemplate?.id);
      setOfferPayload(payload);
      if (payload.candidate?.userId) {
        setChatContext({
          candidateId: payload.candidate.id,
          receiverId: payload.candidate.userId,
          name: payload.candidate.name,
        });
      }
      setMatches((prev) => prev.filter((item) => item.id !== candidate.id));
      setSystemMessage(`Offer auto-generated for ${candidate.name}`);
      await loadSelectedOffers();
    } catch (error) {
      setSystemMessage(error.message);
    } finally {
      setHireInProgress('');
    }
  };

  const handleSpotSubmit = async (form) => {
    setLoading((prev) => ({ ...prev, spot: true }));
    try {
      await createSpotCandidate(form);
      setSpotOpen(false);
      setSystemMessage('Spot candidate added');
      loadMatches(selectedTemplate?.id);
    } catch (error) {
      setSystemMessage(error.message);
    } finally {
      setLoading((prev) => ({ ...prev, spot: false }));
    }
  };

  const handleMassPlan = async ({ count, location }) => {
    if (!selectedTemplate) return;
    setLoading((prev) => ({ ...prev, mass: true }));
    try {
      const response = await createMassHirePlan({
        templateId: selectedTemplate.id,
        count,
        location,
      });
      setMassSuggestions(response.suggestions);
      setSystemMessage('Batch ready — pick and call');
    } catch (error) {
      setSystemMessage(error.message);
    } finally {
      setLoading((prev) => ({ ...prev, mass: false }));
    }
  };

  const handleChatStart = (candidate) => {
    if (!candidate.userId) {
      setSystemMessage('This candidate is not on InstHire chat yet.');
      return;
    }
    setChatContext({
      candidateId: candidate.id,
      receiverId: candidate.userId,
      name: candidate.name,
    });
  };

  useEffect(() => {
    if (!socket) return undefined;
    const refreshOffers = () => loadSelectedOffers();
    socket.on('offer:new', refreshOffers);
    socket.on('offer:update', refreshOffers);
    return () => {
      socket.off('offer:new', refreshOffers);
      socket.off('offer:update', refreshOffers);
    };
  }, [socket]);

  // Scroll to section when sidebar changes
  useEffect(() => {
    const el = document.getElementById(activeSection);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [activeSection]);

  return (
    <div className="min-h-screen flex bg-linear-to-br from-indigo-50 via-sky-50 to-purple-100">
      <button
        className={`fixed top-4 left-4 z-40 p-2 rounded-full bg-white shadow-lg border border-indigo-100 hover:bg-indigo-50 transition ${sidebarOpen ? 'hidden' : 'flex'} items-center justify-center`}
        onClick={() => setSidebarOpen(true)}
        aria-label="Open sidebar"
        style={{ width: 44, height: 44 }}
      >
        <svg className="w-6 h-6 text-indigo-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        user={user}
        onLogout={logout}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <main className={`flex-1 px-4 md:px-10 py-8 space-y-10 transition-all duration-300 ${sidebarOpen ? 'ml-60' : 'ml-0'}`}>
        <header className="space-y-4 rounded-3xl bg-linear-to-r from-indigo-900 via-indigo-800 to-indigo-700 p-8 text-white shadow-2xl border border-indigo-200/30">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-indigo-200">InstHire Provider</p>
              <h1 className="text-4xl font-bold tracking-tight drop-shadow-lg">Provider control room</h1>
              <p className="mt-2 text-base text-indigo-100">
                Voice-led, auto-matching, one-tap hiring for neighbourhood MSMEs.
              </p>
            </div>
          </div>
          {systemMessage && (
            <p className="rounded-2xl bg-white/20 px-4 py-2 text-sm text-white shadow-inner">
              {systemMessage}
            </p>
          )}
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-4 shadow text-white">
              <p className="text-xs text-indigo-200">Active role template</p>
              <p className="text-2xl font-semibold">{selectedTemplate?.name || '—'}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 shadow text-white">
              <p className="text-xs text-indigo-200">Instant matches</p>
              <p className="text-2xl font-semibold">{matches.length}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 shadow text-white">
              <p className="text-xs text-indigo-200">Feed auto-refresh</p>
              <p className="text-2xl font-semibold">
                {loading.feed ? 'Syncing...' : 'Every 25 sec'}
              </p>
            </div>
          </div>
        </header>

        <section id="role-templates" className="space-y-4 scroll-mt-24">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Role templates
            </h2>
            <p className="text-xs text-slate-400">Auto salary • hours • recommended candidates</p>
          </div>
          {templates.length === 0 ? (
            <Skeleton height={120} />
          ) : (
            <RoleTemplateGrid
              templates={templates}
              selectedId={selectedTemplate?.id}
              onSelect={(template) => {
                setSelectedTemplate(template);
                setMassSuggestions([]);
              }}
            />
          )}
        </section>

        <section id="voice-console" className="scroll-mt-24">
          <VoiceConsole
            isListening={voiceState.listening}
            onStart={startListening}
            onStop={stopListening}
            lastTranscript={voiceState.transcript}
            lastResult={voiceState.result}
            error={voiceState.error}
            templateName={selectedTemplate?.name || '—'}
          />
          {voiceState.error && (
            <div className="mt-2 rounded-xl bg-red-100 text-red-700 px-4 py-2 text-sm font-semibold flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" /></svg>
              <span>{voiceState.error}</span>
            </div>
          )}
        </section>

        <section id="matches" className="space-y-4 scroll-mt-24">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Instant matches
            </h2>
            <button
              type="button"
              className="text-xs text-indigo-600"
              onClick={() => loadMatches(selectedTemplate?.id)}
            >
              Refresh
            </button>
          </div>
          {loading.matches ? (
            <Skeleton height={120} />
          ) : (
            <MatchedCandidates
              matches={matches}
              onCall={(candidate) => setCallCandidate(candidate)}
              onHire={(candidate) => handleHire(candidate)}
              onChat={handleChatStart}
              hireInProgress={hireInProgress}
            />
          )}
        </section>

        <section id="daily-feed" className="scroll-mt-24">
          {loading.feed ? <Skeleton height={120} /> : <DailyFeed feed={feed} />}
        </section>

        <section id="mass-hire" className="scroll-mt-24">
          <MassHireWidget
            onPlan={handleMassPlan}
            loading={loading.mass}
            suggestions={massSuggestions}
            templateName={selectedTemplate?.name || ''}
          />
        </section>

        <section id="spot-hire" className="scroll-mt-24">
          <SpotHireModal
            open={spotOpen}
            onClose={() => setSpotOpen(false)}
            templates={templates}
            onSubmit={handleSpotSubmit}
            loading={loading.spot}
          />
        </section>

        <CallOutcomeSheet
          candidate={callCandidate}
          onClose={() => setCallCandidate(null)}
          onSubmit={handleStatusUpdate}
          loading={loading.call}
        />
        <OfferPanel payload={offerPayload} onClose={() => setOfferPayload(null)} />
        <ChatDrawer
          open={Boolean(chatContext)}
          onClose={() => setChatContext(null)}
          candidateId={chatContext?.candidateId}
          receiverId={chatContext?.receiverId}
          socket={socket}
          currentUser={user}
          title={chatContext ? `Chat with ${chatContext.name}` : 'Chat'}
        />
        <AssistantDrawer
          open={assistantOpen}
          onClose={() => setAssistantOpen(false)}
          persona="employer"
        />
      </main>
      <button
        type="button"
        onClick={() => setAssistantOpen(true)}
        className="fixed bottom-6 right-6 z-30 rounded-full bg-indigo-600 px-5 py-4 text-sm font-semibold text-white shadow-2xl transition hover:bg-indigo-500"
      >
        Provider Copilot
      </button>
    </div>
  );
};

export default Dashboard;


