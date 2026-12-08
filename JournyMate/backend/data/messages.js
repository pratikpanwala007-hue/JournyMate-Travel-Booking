// In-memory storage for Contact form submissions.

let messages = [];

module.exports = {
  getMessages: () => messages,
  addMessage: (message) => {
    const newMessage = { id: Date.now(), createdAt: new Date().toISOString(), read: false, ...message };
    messages.push(newMessage);
    return newMessage;
  },
};
