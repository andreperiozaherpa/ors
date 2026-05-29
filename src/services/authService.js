const SESSION_KEY = '_ors_merchant_session';

/**
 * Authentication service to encapsulate API calls.
 * Currently uses Mock logic with localStorage for frontend-only state preservation,
 * designed for easy swapping with Axios/Fetch when Laravel API endpoint is ready.
 */
export const authService = {
  /**
   * Retrieves the current active user session from local storage.
   * @returns {Object|null} The parsed merchant user object or null.
   */
  getStoredSession() {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      console.error('Failed to parse merchant session:', e);
      return null;
    }
  },

  /**
   * Performs login request.
   * @param {string} email 
   * @param {string} password 
   * @returns {Promise<Object>} Promise resolving to the merchant user object.
   */
  async login(email, password) {
    return new Promise((resolve, reject) => {
      // Simulate network latency (1000ms)
      setTimeout(() => {
        // Validation check (can accept any valid format, lets mock demo credential check)
        if (!email || !password) {
          return reject(new Error('Email dan password wajib diisi.'));
        }

        // Mock merchant user object
        const mockUser = {
          id: 'merchant_1028',
          name: 'Budi Santoso',
          businessName: 'Butik Hijabku SCBD',
          whatsApp: '081234567890',
          email: email,
          joinDate: new Date().toLocaleDateString('id-ID'),
        };

        // Persist session locally
        localStorage.setItem(SESSION_KEY, JSON.stringify(mockUser));
        resolve(mockUser);
      }, 1000);
    });
  },

  /**
   * Performs register merchant request.
   * @param {Object} merchantData 
   * @returns {Promise<Object>} Promise resolving to the created merchant user object.
   */
  async register(merchantData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const { name, businessName, whatsApp, email, password } = merchantData;
        if (!name || !businessName || !whatsApp || !email || !password) {
          return reject(new Error('Semua field wajib diisi untuk pendaftaran.'));
        }

        const mockUser = {
          id: `merchant_${Math.floor(Math.random() * 9000) + 1000}`,
          name,
          businessName,
          whatsApp,
          email,
          joinDate: new Date().toLocaleDateString('id-ID'),
        };

        // Note: For demo flow, we register but do not auto-login to let user see login page first
        resolve(mockUser);
      }, 1200);
    });
  },

  /**
   * Destroys active session.
   * @returns {Promise<void>}
   */
  async logout() {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem(SESSION_KEY);
        resolve();
      }, 500);
    });
  }
};
