/**
 * Settings Management System
 * Handles user account, theme, MyPlayer builds, and stats tracking
 */

const SettingsManager = {
  // Initialize localStorage with defaults
  init() {
    if (!localStorage.getItem('userProfile')) {
      localStorage.setItem('userProfile', JSON.stringify({
        username: '',
        displayName: '',
        bio: '',
        favoriteTeam: 'Lakers',
        avatar: '🏀',
        createdAt: new Date().toISOString(),
      }));
    }
    if (!localStorage.getItem('appSettings')) {
      localStorage.setItem('appSettings', JSON.stringify({
        theme: 'dark',
        teamTheme: 'Lakers',
        fontSize: 'medium',
        notifications: true,
        privacy: 'public',
      }));
    }
    if (!localStorage.getItem('myPlayerBuilds')) {
      localStorage.setItem('myPlayerBuilds', JSON.stringify([]));
    }
    if (!localStorage.getItem('playerStats')) {
      localStorage.setItem('playerStats', JSON.stringify({
        points: 0,
        assists: 0,
        rebounds: 0,
        games: 0,
        winRate: 0,
        overallRating: 60,
        badgesUnlocked: [],
      }));
    }
    if (!localStorage.getItem('sharedBuilds')) {
      localStorage.setItem('sharedBuilds', JSON.stringify([]));
    }
  },

  // USER PROFILE MANAGEMENT
  getUserProfile() {
    return JSON.parse(localStorage.getItem('userProfile'));
  },

  updateUserProfile(updates) {
    const profile = this.getUserProfile();
    const updated = { ...profile, ...updates };
    localStorage.setItem('userProfile', JSON.stringify(updated));
    return updated;
  },

  // APP SETTINGS MANAGEMENT
  getAppSettings() {
    return JSON.parse(localStorage.getItem('appSettings'));
  },

  updateAppSettings(updates) {
    const settings = this.getAppSettings();
    const updated = { ...settings, ...updates };
    localStorage.setItem('appSettings', JSON.stringify(updated));
    this.applyTheme(updated.theme, updated.teamTheme);
    return updated;
  },

  // THEME APPLICATION
  applyTheme(theme, teamTheme) {
    const root = document.documentElement;
    let colors = {};

    const themes = {
      Lakers: { primary: '#ffd700', secondary: '#552583', bg: '#0a0a0a' },
      Celtics: { primary: '#007a33', secondary: '#000000', bg: '#0a0a0a' },
      Warriors: { primary: '#1d428a', secondary: '#ffc72c', bg: '#0a0a0a' },
      Heat: { primary: '#98002e', secondary: '#f9a01b', bg: '#0a0a0a' },
      Nets: { primary: '#000000', secondary: '#ffffff', bg: '#0a0a0a' },
      Suns: { primary: '#e56021', secondary: '#1d1160', bg: '#0a0a0a' },
    };

    colors = themes[teamTheme] || themes.Lakers;

    root.style.setProperty('--primary-color', colors.primary);
    root.style.setProperty('--secondary-color', colors.secondary);
    root.style.setProperty('--bg-color', colors.bg);

    if (theme === 'light') {
      document.body.style.background = '#f5f5f5';
      document.body.style.color = '#333';
    } else {
      document.body.style.background = colors.bg;
      document.body.style.color = '#f2ece4';
    }
  },

  // MYPLAYER BUILDS MANAGEMENT
  getMyPlayerBuilds() {
    return JSON.parse(localStorage.getItem('myPlayerBuilds')) || [];
  },

  saveBuild(build) {
    const builds = this.getMyPlayerBuilds();
    const newBuild = {
      id: Date.now(),
      ...build,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: [],
    };
    builds.push(newBuild);
    localStorage.setItem('myPlayerBuilds', JSON.stringify(builds));
    return newBuild;
  },

  deleteBuild(buildId) {
    let builds = this.getMyPlayerBuilds();
    builds = builds.filter(b => b.id !== buildId);
    localStorage.setItem('myPlayerBuilds', JSON.stringify(builds));
  },

  updateBuild(buildId, updates) {
    let builds = this.getMyPlayerBuilds();
    builds = builds.map(b => b.id === buildId ? { ...b, ...updates } : b);
    localStorage.setItem('myPlayerBuilds', JSON.stringify(builds));
  },

  // PLAYER STATS MANAGEMENT
  getPlayerStats() {
    return JSON.parse(localStorage.getItem('playerStats'));
  },

  updatePlayerStats(stats) {
    const current = this.getPlayerStats();
    const updated = { ...current, ...stats };
    localStorage.setItem('playerStats', JSON.stringify(updated));
    return updated;
  },

  addGameStats(points, assists, rebounds, won) {
    const stats = this.getPlayerStats();
    stats.points += points;
    stats.assists += assists;
    stats.rebounds += rebounds;
    stats.games += 1;
    stats.winRate = ((stats.winRate * (stats.games - 1) + (won ? 100 : 0)) / stats.games);
    localStorage.setItem('playerStats', JSON.stringify(stats));
    return stats;
  },

  calculateOverallRating() {
    const stats = this.getPlayerStats();
    const avgPoints = stats.games > 0 ? stats.points / stats.games : 0;
    const avgAssists = stats.games > 0 ? stats.assists / stats.games : 0;
    const rating = Math.min(99, 60 + (avgPoints * 0.5) + (avgAssists * 2) + (stats.winRate * 0.1));
    return Math.round(rating);
  },

  // SHARED BUILDS MANAGEMENT
  getSharedBuilds() {
    return JSON.parse(localStorage.getItem('sharedBuilds')) || [];
  },

  shareBuild(buildId) {
    const builds = this.getMyPlayerBuilds();
    const build = builds.find(b => b.id === buildId);
    if (!build) return null;

    let sharedBuilds = this.getSharedBuilds();
    const sharedBuild = {
      ...build,
      sharedBy: this.getUserProfile().displayName || 'Anonymous',
      sharedAt: new Date().toISOString(),
      likes: 0,
      comments: [],
      rating: 0,
    };
    sharedBuilds.push(sharedBuild);
    localStorage.setItem('sharedBuilds', JSON.stringify(sharedBuilds));
    return sharedBuild;
  },

  likeBuild(buildId) {
    let sharedBuilds = this.getSharedBuilds();
    sharedBuilds = sharedBuilds.map(b => 
      b.id === buildId ? { ...b, likes: (b.likes || 0) + 1 } : b
    );
    localStorage.setItem('sharedBuilds', JSON.stringify(sharedBuilds));
  },

  commentOnBuild(buildId, comment, author) {
    let sharedBuilds = this.getSharedBuilds();
    sharedBuilds = sharedBuilds.map(b => {
      if (b.id === buildId) {
        b.comments = b.comments || [];
        b.comments.push({
          id: Date.now(),
          author,
          text: comment,
          timestamp: new Date().toISOString(),
        });
      }
      return b;
    });
    localStorage.setItem('sharedBuilds', JSON.stringify(sharedBuilds));
  },

  // UTILITY FUNCTIONS
  exportSettings() {
    const data = {
      userProfile: this.getUserProfile(),
      appSettings: this.getAppSettings(),
      myPlayerBuilds: this.getMyPlayerBuilds(),
      playerStats: this.getPlayerStats(),
    };
    return JSON.stringify(data, null, 2);
  },

  importSettings(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      if (data.userProfile) localStorage.setItem('userProfile', JSON.stringify(data.userProfile));
      if (data.appSettings) localStorage.setItem('appSettings', JSON.stringify(data.appSettings));
      if (data.myPlayerBuilds) localStorage.setItem('myPlayerBuilds', JSON.stringify(data.myPlayerBuilds));
      if (data.playerStats) localStorage.setItem('playerStats', JSON.stringify(data.playerStats));
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  },

  clearAllData() {
    localStorage.removeItem('userProfile');
    localStorage.removeItem('appSettings');
    localStorage.removeItem('myPlayerBuilds');
    localStorage.removeItem('playerStats');
    localStorage.removeItem('sharedBuilds');
    this.init();
  },
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  SettingsManager.init();
  const settings = SettingsManager.getAppSettings();
  SettingsManager.applyTheme(settings.theme, settings.teamTheme);
});
