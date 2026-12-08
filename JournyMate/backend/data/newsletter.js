// In-memory newsletter subscriber list.

let subscribers = [];

module.exports = {
  getSubscribers: () => subscribers,
  subscribe: (email) => {
    if (subscribers.some((s) => s.email.toLowerCase() === email.toLowerCase())) {
      return null; // already subscribed
    }
    const entry = { id: Date.now(), email, subscribedAt: new Date().toISOString() };
    subscribers.push(entry);
    return entry;
  },
};
