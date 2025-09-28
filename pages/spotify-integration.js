// Spotify Integration for Klass Band Website
// This file handles all Spotify API interactions

class SpotifyAPI {
    constructor() {
        this.clientId = '37c8b52a92df4c9cb1073eebb93c4c66';
        this.clientSecret = 'a390202a5191476b84ee693391908462';
        this.accessToken = null;
        this.tokenExpiry = null;
        this.baseURL = 'https://api.spotify.com/v1';
    }

    // Get access token using Client Credentials flow
    async getAccessToken() {
        if (this.accessToken && this.tokenExpiry > Date.now()) {
            return this.accessToken;
        }

        const response = await fetch('https://accounts.spotify.com/api/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': `Basic ${btoa(`${this.clientId}:${this.clientSecret}`)}`
            },
            body: 'grant_type=client_credentials'
        });

        const data = await response.json();
        this.accessToken = data.access_token;
        this.tokenExpiry = Date.now() + (data.expires_in * 1000);
        
        return this.accessToken;
    }

    // Search for Klass artist
    async searchArtist(artistName = 'Klass') {
        const token = await this.getAccessToken();
        
        const response = await fetch(
            `${this.baseURL}/search?q=${encodeURIComponent(artistName)}&type=artist&limit=50`,
            {
                headers: { 'Authorization': `Bearer ${token}` }
            }
        );

        const data = await response.json();
        
        // Look for exact or close matches for "Klass"
        const artists = data.artists.items;
        const klassArtist = artists.find(artist => 
            artist.name.toLowerCase().includes('klass') ||
            artist.name.toLowerCase() === 'klass'
        );

        return klassArtist || artists[0]; // Return best match or first result
    }

    // Get artist's albums
    async getArtistAlbums(artistId) {
        const token = await this.getAccessToken();
        
        const response = await fetch(
            `${this.baseURL}/artists/${artistId}/albums?include_groups=album,single&market=US&limit=50`,
            {
                headers: { 'Authorization': `Bearer ${token}` }
            }
        );

        return response.json();
    }

    // Get album tracks
    async getAlbumTracks(albumId) {
        const token = await this.getAccessToken();
        
        const response = await fetch(
            `${this.baseURL}/albums/${albumId}/tracks`,
            {
                headers: { 'Authorization': `Bearer ${token}` }
            }
        );

        return response.json();
    }

    // Get artist's top tracks
    async getArtistTopTracks(artistId) {
        const token = await this.getAccessToken();
        
        const response = await fetch(
            `${this.baseURL}/artists/${artistId}/top-tracks?market=US`,
            {
                headers: { 'Authorization': `Bearer ${token}` }
            }
        );

        return response.json();
    }

    // Get full artist information
    async getArtistInfo(artistId) {
        const token = await this.getAccessToken();
        
        const response = await fetch(
            `${this.baseURL}/artists/${artistId}`,
            {
                headers: { 'Authorization': `Bearer ${token}` }
            }
        );

        return response.json();
    }

    // Get complete Klass data for website
    async getKlassData() {
        try {
            // First, find Klass artist
            const artist = await this.searchArtist('Klass');
            if (!artist) {
                throw new Error('Klass artist not found on Spotify');
            }

            // Get all the data we need
            const [artistInfo, albums, topTracks] = await Promise.all([
                this.getArtistInfo(artist.id),
                this.getArtistAlbums(artist.id),
                this.getArtistTopTracks(artist.id)
            ]);

            // Get track details for each album
            const albumsWithTracks = await Promise.all(
                albums.items.map(async (album) => {
                    const tracks = await this.getAlbumTracks(album.id);
                    return {
                        ...album,
                        tracks: tracks.items
                    };
                })
            );

            return {
                artist: artistInfo,
                albums: albumsWithTracks,
                topTracks: topTracks.tracks,
                lastUpdated: new Date().toISOString()
            };

        } catch (error) {
            console.error('Error fetching Klass data:', error);
            return null;
        }
    }

    // Format data for website display
    formatAlbumForWebsite(album) {
        return {
            id: album.id,
            name: album.name,
            coverArt: album.images[0]?.url || '/assets/default-album.jpg',
            releaseDate: album.release_date,
            totalTracks: album.total_tracks,
            spotifyUrl: album.external_urls.spotify,
            tracks: album.tracks || []
        };
    }

    formatTrackForWebsite(track) {
        return {
            id: track.id,
            name: track.name,
            duration: this.formatDuration(track.duration_ms),
            trackNumber: track.track_number,
            previewUrl: track.preview_url,
            spotifyUrl: track.external_urls.spotify
        };
    }

    formatDuration(ms) {
        const minutes = Math.floor(ms / 60000);
        const seconds = ((ms % 60000) / 1000).toFixed(0);
        return `${minutes}:${seconds.padStart(2, '0')}`;
    }
}

// Website integration functions
class KlassWebsiteIntegration {
    constructor() {
        this.spotify = new SpotifyAPI();
        this.cache = {
            data: null,
            timestamp: null,
            expiry: 24 * 60 * 60 * 1000 // 24 hours
        };
    }

    // Get cached data or fetch fresh data
    async getKlassData() {
        const now = Date.now();
        
        // Check if we have valid cached data
        if (this.cache.data && this.cache.timestamp && 
            (now - this.cache.timestamp < this.cache.expiry)) {
            return this.cache.data;
        }

        // Fetch fresh data
        const data = await this.spotify.getKlassData();
        if (data) {
            this.cache.data = data;
            this.cache.timestamp = now;
            
            // Store in localStorage for persistence
            localStorage.setItem('klassSpotifyData', JSON.stringify({
                data: data,
                timestamp: now
            }));
        }

        return data;
    }

    // Load data from localStorage on page load
    loadCachedData() {
        try {
            const cached = localStorage.getItem('klassSpotifyData');
            if (cached) {
                const parsed = JSON.parse(cached);
                const now = Date.now();
                
                if (now - parsed.timestamp < this.cache.expiry) {
                    this.cache.data = parsed.data;
                    this.cache.timestamp = parsed.timestamp;
                    return parsed.data;
                }
            }
        } catch (error) {
            console.error('Error loading cached Spotify data:', error);
        }
        return null;
    }

    // Update music page with real Spotify data
    async updateMusicPage() {
        const data = await this.getKlassData();
        if (!data) return;

        // Update artist info
        if (data.artist) {
            const followersEl = document.querySelector('.artist-followers');
            if (followersEl) {
                followersEl.textContent = data.artist.followers.total.toLocaleString() + ' followers';
            }
            const popularityEl = document.querySelector('.artist-popularity');
            if (popularityEl) {
                popularityEl.textContent = 'Popularity: ' + data.artist.popularity + '/100';
            }
        }

        // Update albums grid
        const albumsGrid = document.querySelector('.albums-grid');
        if (albumsGrid && data.albums) {
            albumsGrid.innerHTML = data.albums.map(album => 
                '<div class="album-card bg-gray-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform">' +
                    '<div class="aspect-square relative">' +
                        '<img src="' + (album.images[0]?.url || '/assets/default-album.jpg') + '" ' +
                             'alt="' + album.name + '" ' +
                             'class="w-full h-full object-cover">' +
                        '<div class="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors flex items-center justify-center">' +
                            '<a href="' + album.external_urls.spotify + '" target="_blank" ' +
                               'class="opacity-0 hover:opacity-100 transition-opacity">' +
                                '<i class="fas fa-play-circle text-5xl text-yellow-400"></i>' +
                            '</a>' +
                        '</div>' +
                    '</div>' +
                    '<div class="p-6">' +
                        '<h3 class="text-xl font-bold mb-2 text-yellow-400">' + album.name + '</h3>' +
                        '<p class="text-gray-400 mb-2">' + album.album_type + ' • ' + album.release_date.split('-')[0] + '</p>' +
                        '<p class="text-gray-500 text-sm mb-4">' + album.total_tracks + ' tracks</p>' +
                        '<div class="flex gap-3">' +
                            '<a href="' + album.external_urls.spotify + '" target="_blank" class="text-green-400 hover:text-green-300">' +
                                '<i class="fab fa-spotify text-xl"></i>' +
                            '</a>' +
                        '</div>' +
                    '</div>' +
                '</div>'
            ).join('');
        }

        // Update top tracks
        const topTracksContainer = document.querySelector('.top-tracks');
        if (topTracksContainer && data.topTracks) {
            topTracksContainer.innerHTML = data.topTracks.slice(0, 5).map((track, index) => 
                '<div class="bg-black p-4 rounded-lg border border-yellow-400/20 hover:border-yellow-400/50 transition-colors flex items-center justify-between">' +
                    '<div class="flex items-center">' +
                        '<div class="w-12 h-12 bg-gradient-to-br from-red-900 to-yellow-400 rounded-lg flex items-center justify-center mr-4">' +
                            '<span class="text-white font-bold">' + (index + 1) + '</span>' +
                        '</div>' +
                        '<div>' +
                            '<h3 class="text-lg font-bold text-yellow-400">' + track.name + '</h3>' +
                            '<p class="text-gray-400">' + track.album.name + '</p>' +
                        '</div>' +
                    '</div>' +
                    '<div class="flex items-center space-x-4">' +
                        '<span class="text-gray-400">' + this.spotify.formatDuration(track.duration_ms) + '</span>' +
                        '<a href="' + track.external_urls.spotify + '" target="_blank" class="text-green-400 hover:text-green-300">' +
                            '<i class="fab fa-spotify text-xl"></i>' +
                        '</a>' +
                    '</div>' +
                '</div>'
            ).join('');
        }
    }

    // Initialize the integration
    async init() {
        // Try to load cached data first for immediate display
        const cachedData = this.loadCachedData();
        if (cachedData) {
            await this.updateMusicPage();
        }

        // Then fetch fresh data in the background
        await this.updateMusicPage();
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SpotifyAPI, KlassWebsiteIntegration };
}