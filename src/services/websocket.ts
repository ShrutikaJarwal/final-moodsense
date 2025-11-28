class WebSocketService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 3000;
  private userId: number | null = null;

  constructor() {
    this.connect = this.connect.bind(this);
    this.disconnect = this.disconnect.bind(this);
    this.sendMessage = this.sendMessage.bind(this);
    this.onMessage = this.onMessage.bind(this);
    this.onError = this.onError.bind(this);
    this.onClose = this.onClose.bind(this);
  }

  connect(userId: number) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      return;
    }

    this.userId = userId;
    const wsUrl = `ws://localhost:8000/ws/${userId}`;

    try {
      this.ws = new WebSocket(wsUrl);

      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.reconnectAttempts = 0;
      };

      this.ws.onmessage = this.onMessage;
      this.ws.onerror = this.onError;
      this.ws.onclose = this.onClose;
    } catch (error) {
      console.error('WebSocket connection error:', error);
      this.handleReconnect();
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  sendMessage(type: string, data: Record<string, unknown>) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type, ...data }));
    } else {
      console.warn('WebSocket is not connected');
    }
  }

  private onMessage(event: MessageEvent) {
    try {
      const data = JSON.parse(event.data);
      console.log('WebSocket message received:', data);

      // Handle different message types
      switch (data.type) {
        case 'chat_response':
          // Handle chat response
          if (window.dispatchEvent) {
            window.dispatchEvent(new CustomEvent('chatResponse', { detail: data }));
          }
          break;
        case 'emotion_result':
          // Handle emotion prediction result
          if (window.dispatchEvent) {
            window.dispatchEvent(new CustomEvent('emotionResult', { detail: data }));
          }
          break;
        default:
          console.log('Unknown message type:', data.type);
      }
    } catch (error) {
      console.error('Error parsing WebSocket message:', error);
    }
  }

  private onError(event: Event) {
    console.error('WebSocket error:', event);
  }

  private onClose(event: CloseEvent) {
    console.log('WebSocket closed:', event.code, event.reason);
    this.ws = null;

    // Attempt to reconnect if not a normal closure
    if (event.code !== 1000) {
      this.handleReconnect();
    }
  }

  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts && this.userId) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);

      setTimeout(() => {
        this.connect(this.userId!);
      }, this.reconnectInterval);
    } else {
      console.error('Max reconnection attempts reached');
    }
  }

  // Send chat message via WebSocket
  sendChatMessage(message: string) {
    this.sendMessage('chat', { message });
  }

  // Request emotion prediction via WebSocket
  requestEmotionPrediction(text: string) {
    this.sendMessage('emotion_check', { text });
  }
}

export const websocketService = new WebSocketService();
