// src/services/api.ts
const API_BASE_URL = `http://${window.location.hostname}:3001`;

class ApiService {
  // Save token
  setToken(token: string) {
    localStorage.setItem("token", token);
  }

  // Get token
  getToken() {
    return localStorage.getItem("token");
  }

  // Clear token
  clearToken() {
    localStorage.removeItem("token");
  }

  // -------------------------------------------
  //          ⭐ GOOGLE OAUTH
  // -------------------------------------------

  // Start Google login (frontend will redirect to backend)
  async googleLogin(): Promise<{ authorization_url: string }> {
    const resp = await fetch(`${API_BASE_URL}/google/login`);
    return resp.json();
  }

  // We DO NOT USE googleCallback() anymore because
  // backend redirects directly with ?token=
  // So we remove it completely.


  // -------------------------------------------
  //          ⭐ CHATBOT
  // -------------------------------------------

  async sendMessage(message: string) {
    const resp = await fetch(`${API_BASE_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    return resp.json();
  }

  // -------------------------------------------
  //          ⭐ EMOTION DETECTION
  // -------------------------------------------

  async predictEmotion(text: string) {
    const resp = await fetch(`${API_BASE_URL}/emotion`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    return resp.json();
  }
}

export const apiService = new ApiService();
export default apiService;
