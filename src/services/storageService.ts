export interface ListeningSession {
  id: string;
  title: string;
  author: string;
  timestamp: number;
  listenDuration: number;
  interests: string[];
}

export interface UserAnalytics {
  totalListenTime: number;
  sessionsCount: number;
  favoriteCategories: Record<string, number>;
  topEpisodes: ListeningSession[];
  listeningHistory: ListeningSession[];
}

const STORAGE_KEY = 'podstream_data';
const ANALYTICS_KEY = 'podstream_analytics';
const FAVORITES_KEY = 'podstream_favorites';

export const storageService = {
  // Listening History
  addToHistory(session: ListeningSession) {
    const history = this.getHistory();
    history.push(session);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    this.updateAnalytics(session);
  },

  getHistory(): ListeningSession[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  clearHistory() {
    localStorage.removeItem(STORAGE_KEY);
  },

  // Analytics
  updateAnalytics(session: ListeningSession) {
    const analytics = this.getAnalytics();
    analytics.totalListenTime += session.listenDuration;
    analytics.sessionsCount += 1;

    // Update favorite categories
    session.interests.forEach(interest => {
      analytics.favoriteCategories[interest] = (analytics.favoriteCategories[interest] || 0) + 1;
    });

    // Add to top episodes
    const existingEpisode = analytics.topEpisodes.find(ep => ep.id === session.id);
    if (existingEpisode) {
      existingEpisode.listenDuration += session.listenDuration;
    } else {
      analytics.topEpisodes.push(session);
    }

    // Keep only top 10 episodes
    analytics.topEpisodes.sort((a, b) => b.listenDuration - a.listenDuration);
    analytics.topEpisodes = analytics.topEpisodes.slice(0, 10);

    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(analytics));
  },

  getAnalytics(): UserAnalytics {
    const data = localStorage.getItem(ANALYTICS_KEY);
    if (data) return JSON.parse(data);
    
    return {
      totalListenTime: 0,
      sessionsCount: 0,
      favoriteCategories: {},
      topEpisodes: [],
      listeningHistory: []
    };
  },

  // Favorites
  addToFavorites(podcastId: string, title: string) {
    const favorites = this.getFavorites();
    if (!favorites.find(f => f.id === podcastId)) {
      favorites.push({ id: podcastId, title, addedAt: Date.now() });
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  },

  removeFromFavorites(podcastId: string) {
    const favorites = this.getFavorites();
    const filtered = favorites.filter(f => f.id !== podcastId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
  },

  getFavorites(): Array<{ id: string; title: string; addedAt: number }> {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  },

  isFavorite(podcastId: string): boolean {
    return this.getFavorites().some(f => f.id === podcastId);
  },

  // Downloaded episodes
  addDownloadedEpisode(episodeId: string, title: string, duration: number) {
    const downloaded = this.getDownloadedEpisodes();
    if (!downloaded.find(d => d.id === episodeId)) {
      downloaded.push({
        id: episodeId,
        title,
        duration,
        downloadedAt: Date.now()
      });
      localStorage.setItem('podstream_downloads', JSON.stringify(downloaded));
    }
  },

  getDownloadedEpisodes(): Array<{ id: string; title: string; duration: number; downloadedAt: number }> {
    const data = localStorage.getItem('podstream_downloads');
    return data ? JSON.parse(data) : [];
  },

  // Current listening session
  setCurrentSession(session: Partial<ListeningSession>) {
    localStorage.setItem('podstream_current_session', JSON.stringify(session));
  },

  getCurrentSession(): Partial<ListeningSession> | null {
    const data = localStorage.getItem('podstream_current_session');
    return data ? JSON.parse(data) : null;
  },

  clearCurrentSession() {
    localStorage.removeItem('podstream_current_session');
  }
};
