import { Platform } from "react-native";

// TODO: Replace '192.168.x.x' with your actual PC IP address (run 'ipconfig' to find it)
const SERVER_IP = "44.214.139.171";
export const BASE_URL = `http://${SERVER_IP}:8000`;

export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const errorData = await response.json();
        
        // Handle FastAPI validation errors (422) which are returned in 'detail'
        if (errorData.detail) {
          if (Array.isArray(errorData.detail)) {
            const messages = errorData.detail.map(err => `${err.loc[err.loc.length - 1]}: ${err.msg}`).join('\n');
            throw new Error(messages);
          }
          throw new Error(String(errorData.detail));
        }

        throw new Error(errorData.message || "Registration failed");
      } else {
        throw new Error(`Server error: ${response.status}`);
      }
    }

    // Handle empty responses (like 201 Created) safely
    const text = await response.text();
    return text ? JSON.parse(text) : {};
  } catch (error) {
    throw error;
  }
};

export const checkEmailExists = async (email) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/check-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error("Failed to validate email");
    }

    const text = await response.text();
    return text ? JSON.parse(text) : {};
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (email, password) => {
  try {
    console.log("Sending login request:", { email, password });
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const errorData = await response.json();
        
        // Handle FastAPI validation errors (422)
        if (errorData.detail) {
          if (Array.isArray(errorData.detail)) {
            const messages = errorData.detail.map(err => `${err.loc[err.loc.length - 1]}: ${err.msg}`).join('\n');
            throw new Error(messages);
          }
          throw new Error(String(errorData.detail));
        }

        throw new Error(errorData.message || "Login failed");
      } else {
        throw new Error(`Server error: ${response.status}`);
      }
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

export const searchProducts = async (keyword) => {
  try {
    console.log(`Searching for: ${keyword} at ${BASE_URL}/products/search`);
    const response = await fetch(`${BASE_URL}/products/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ keyword }),
    });

    const text = await response.text();
    console.log("Raw Search Response:", text);

    if (!response.ok) {
      throw new Error(`Search failed: ${response.status}`);
    }

    const data = text ? JSON.parse(text) : null;

    // Handle Async Processing: If backend returns a requestId, poll for results
    if (data && data.status === "PROCESSING" && data.requestId) {
      console.log("Search is processing, polling for results...");
      return await pollSearchResults(data.requestId);
    }

    return data;
  } catch (error) {
    console.error("Search API Error:", error);
    throw error;
  }
};

const pollSearchResults = async (requestId) => {
  const maxRetries = 15; // 30 seconds max wait
  const delay = 2000; // 2 seconds interval

  for (let i = 0; i < maxRetries; i++) {
    await new Promise((resolve) => setTimeout(resolve, delay));

    try {
      console.log(`Polling attempt ${i + 1} for requestId: ${requestId}`);
      // Fetch results using the requestId
      const response = await fetch(`${BASE_URL}/products/results/${requestId}`);

      if (response.status === 404) {
        throw new Error("Backend route missing: /products/results/" + requestId);
      }

      if (response.ok) {
        const result = await response.json();
        // If status is not PROCESSING, we assume we got the data (or an error/completed status)
        if (result && result.status !== "PROCESSING") {
          return result;
        }
      }
    } catch (error) {
      if (error.message.includes("Backend route missing")) {
        throw error;
      }
      console.warn("Polling error:", error);
    }
  }
  throw new Error("Search timed out. Please try again.");
};

/* ---------------- SESSION MANAGEMENT ---------------- */

// Safe import for AsyncStorage to prevent bundler crashes on Web or if missing
let AsyncStorage;
if (Platform.OS !== 'web') {
  try {
    AsyncStorage = require('@react-native-async-storage/async-storage').default;
  } catch (e) {
    console.warn("AsyncStorage not found. Install it for native persistence.");
  }
}

export const saveUserSession = async (sessionData) => {
  try {
    if (Platform.OS === 'web') {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem("user_session", JSON.stringify(sessionData));
      }
    } else if (AsyncStorage) {
      await AsyncStorage.setItem("user_session", JSON.stringify(sessionData));
    }
  } catch (error) {
    console.error("Error saving session:", error);
  }
};

export const getUserSession = async () => {
  try {
    if (Platform.OS === 'web') {
      if (typeof localStorage !== 'undefined') {
        const session = localStorage.getItem("user_session");
        return session ? JSON.parse(session) : null;
      }
      return null;
    } else if (AsyncStorage) {
      const session = await AsyncStorage.getItem("user_session");
      return session ? JSON.parse(session) : null;
    }
    return null;
  } catch (error) {
    console.error("Error getting session:", error);
    return null;
  }
};

export const clearUserSession = async () => {
  try {
    if (Platform.OS === 'web') {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem("user_session");
      }
    } else if (AsyncStorage) {
      await AsyncStorage.removeItem("user_session");
    }
  } catch (error) {
    console.error("Error clearing session:", error);
  }
};