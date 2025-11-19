import { useEffect, useState } from 'react';
import {
  fetchWorkerProfile,
  updateWorkerAvailability,
  fetchWorkerOffers,
  updateWorkerOfferStatus,
} from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import useSocket from '../hooks/useSocket.js';
import ChatDrawer from '../components/ChatDrawer.jsx';
import Skeleton from '../components/Skeleton.jsx';
import AssistantDrawer from '../components/AssistantDrawer.jsx';

const WorkerDashboard = () => {
  const { user, logout } = useAuth();
  const socket = useSocket(user);
  const [profile, setProfile] = useState(null);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [systemMessage, setSystemMessage] = useState('');
  const [chatContext, setChatContext] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const loadData = async () => {
    try {
      const [profileResponse, offersResponse] = await Promise.all([
        fetchWorkerProfile(),
        fetchWorkerOffers(),
      ]);
      setProfile(profileResponse.profile);
      setOffers(offersResponse.offers || []);
    } catch (error) {
      setSystemMessage(error.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (!socket) return undefined;
    const handleOfferNew = () => loadData();
    const handleOfferUpdate = () => loadData();
    socket.on('offer:new', handleOfferNew);
    socket.on('offer:update', handleOfferUpdate);
    return () => {
      socket.off('offer:new', handleOfferNew);
      socket.off('offer:update', handleOfferUpdate);
    };
  }, [socket]);

  const toggleAvailability = async () => {
    if (!profile) return;
    setLoading(true);
    try {
      const response = await updateWorkerAvailability(!profile.isActivelyLooking);
      setProfile(response.profile);
      setSystemMessage(
        response.profile.isActivelyLooking
          ? 'You are visible to providers today.'
          : 'You are offline for today.',
      );
    } catch (error) {
      setSystemMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOffer = async (offerId, status) => {
    try {
      await updateWorkerOfferStatus(offerId, status);
      loadData();
    } catch (error) {
      setSystemMessage(error.message);
    }
  };

  const startChat = (offer) => {
    if (!offer?.employerId) {
      setSystemMessage('Provider chat is not available.');
      return;
    }
    setChatContext({
      candidateId: profile?.id,
      receiverId: offer.employerId,
      title: 'Chat with provider',
    });
  };

  const heroStats = [
    { label: 'Role', value: profile?.roleTemplateId || 'Not set' },
    { label: 'Experience', value: `${profile?.experienceYears || 0} yrs` },
    {
      label: 'Expected salary',
      value: `₹${profile?.salaryExpectation?.toLocaleString() || 0}`,
    },
  ];

  return (
    <div className="min-h-screen flex bg-linear-to-br from-indigo-50 via-sky-50 to-purple-100">
      <main className="mx-auto flex-1 px-4 py-8 md:px-10">
        <header className="space-y-4 rounded-3xl bg-linear-to-r from-indigo-900 via-indigo-800 to-indigo-700 p-8 text-white shadow-2xl border border-indigo-200/30">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-indigo-200">InstHire Seeker</p>
              <h1 className="text-4xl font-bold tracking-tight drop-shadow-lg">
                {profile?.name || user?.name || 'InstHire Seeker'}
              </h1>
              <p className="mt-1 text-sm text-indigo-100">
                {profile?.location || 'Location not shared'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={toggleAvailability}
                className={`rounded-full px-5 py-2 text-sm font-semibold ${
                  profile?.isActivelyLooking ? 'bg-green-500 text-white' : 'bg-white text-slate-900'
                }`}
                disabled={loading}
              >
                {profile?.isActivelyLooking ? 'Active today' : 'Go active'}
              </button>
              <button
                type="button"
                onClick={logout}
                className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold text-white"
              >
                Logout
              </button>
            </div>
          </div>
          {systemMessage && (
            <p className="rounded-2xl bg-white/20 px-4 py-2 text-sm text-white shadow-inner">
              {systemMessage}
            </p>
          )}
          <div className="grid gap-3 md:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/10 p-4 shadow text-white">
                <p className="text-xs text-indigo-200 uppercase">{stat.label}</p>
                <p className="text-2xl font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        </header>

        <section className="mt-8 rounded-3xl bg-white p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Offers & chats
            </h2>
            <p className="text-xs text-slate-400">{offers.length} total</p>
          </div>
          <div className="mt-4 space-y-4">
            {!profile ? (
              <Skeleton height={120} />
            ) : offers.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
                You’ll see offers here when providers select you.
              </p>
            ) : (
              offers.map((offer) => (
                <div
                  key={offer.id}
                  className="rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{offer.offerMessage}</p>
                    <p className="text-sm text-slate-500">
                      Status:{' '}
                      <span className="font-medium text-indigo-600 uppercase">{offer.status}</span>
                    </p>
                    <p className="text-xs text-slate-400">
                      {new Date(offer.createdAt).toLocaleString()} • ₹
                      {offer.salary?.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="rounded-full border border-slate-300 px-4 py-2 text-sm"
                      onClick={() => startChat(offer)}
                    >
                      Chat
                    </button>
                    {offer.status === 'pending' && (
                      <>
                        <button
                          type="button"
                          className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white"
                          onClick={() => handleOffer(offer.id, 'accepted')}
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          className="rounded-full bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
                          onClick={() => handleOffer(offer.id, 'declined')}
                        >
                          Decline
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <ChatDrawer
        open={Boolean(chatContext)}
        onClose={() => setChatContext(null)}
        candidateId={chatContext?.candidateId}
        receiverId={chatContext?.receiverId}
        socket={socket}
        currentUser={user}
        title={chatContext?.title || 'Chat'}
      />
      <AssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        persona="worker"
      />
      <button
        type="button"
        onClick={() => setAssistantOpen(true)}
        className="fixed bottom-6 right-6 z-30 rounded-full bg-indigo-600 px-5 py-4 text-sm font-semibold text-white shadow-2xl transition hover:bg-indigo-500"
      >
        Seeker Copilot
      </button>
    </div>
  );
};

export default WorkerDashboard;

