// Storage API Wrapper - kompatibel dengan window.storage
window.storage = {
  async get(key, shared = false) {
    try {
      const response = await fetch(`/api/storage/${key}`);
      if (!response.ok) throw new Error('Key not found');
      return await response.json();
    } catch (error) {
      throw error;
    }
  },

  async set(key, value, shared = false) {
    try {
      const response = await fetch(`/api/storage/${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value })
      });
      if (!response.ok) throw new Error('Failed to save');
      return await response.json();
    } catch (error) {
      console.error('Error saving:', error);
      return null;
    }
  },

  async delete(key, shared = false) {
    try {
      const response = await fetch(`/api/storage/${key}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete');
      return await response.json();
    } catch (error) {
      console.error('Error deleting:', error);
      return null;
    }
  },

  async list(prefix = '', shared = false) {
    try {
      const response = await fetch(`/api/storage`);
      if (!response.ok) throw new Error('Failed to list');
      const data = await response.json();
      if (prefix) {
        data.keys = data.keys.filter(k => k.startsWith(prefix));
      }
      return data;
    } catch (error) {
      console.error('Error listing:', error);
      return { keys: [], shared: false };
    }
  }
};