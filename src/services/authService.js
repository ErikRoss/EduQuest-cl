// Mock Google OAuth 2.0 authentication service

const MOCK_AUTH_USER = {
    uid: 'user_123',
    email: 'alex.student@school.edu.ua',
    displayName: 'Alex Student',
    photoURL: null,
    provider: 'google.com',
};

/**
 * Simulates Google OAuth 2.0 login flow.
 * In a real app, this would redirect to Google's OAuth consent screen.
 */
export const mockGoogleLogin = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulate successful Google sign-in
            const authResult = {
                user: { ...MOCK_AUTH_USER },
                credential: {
                    accessToken: 'mock_access_token_' + Date.now(),
                    idToken: 'mock_id_token_' + Date.now(),
                },
            };
            // Persist to sessionStorage to survive page reloads during dev
            sessionStorage.setItem('eduquest_auth', JSON.stringify(authResult.user));
            resolve(authResult);
        }, 1200);
    });
};

/**
 * Simulates logout.
 */
export const mockLogout = () => {
    return new Promise((resolve) => {
        sessionStorage.removeItem('eduquest_auth');
        setTimeout(resolve, 300);
    });
};

/**
 * Check if there's a persisted session.
 */
export const getPersistedUser = () => {
    try {
        const data = sessionStorage.getItem('eduquest_auth');
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
};
