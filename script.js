// Movie API - Using OMDB API
// Get a free API key from http://www.omdbapi.com/apikey.aspx
// For now using demo key - replace with your own key for better results
const API_KEY = 'demo'; 
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&`;

// Extended example movies for fallback search
const allExampleMovies = [
    {
        Title: 'The Matrix',
        Year: '1999',
        imdbRating: '8.7',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
        Plot: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
        Response: 'True'
    },
    {
        Title: 'Inception',
        Year: '2010',
        imdbRating: '8.8',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
        Plot: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        Response: 'True'
    },
    {
        Title: 'The Dark Knight',
        Year: '2008',
        imdbRating: '9.0',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg',
        Plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
        Response: 'True'
    },
    {
        Title: 'Pulp Fiction',
        Year: '1994',
        imdbRating: '8.9',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3Yz5bNjVX._V1_SX300.jpg',
        Plot: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
        Response: 'True'
    },
    {
        Title: 'Interstellar',
        Year: '2014',
        imdbRating: '8.6',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
        Plot: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
        Response: 'True'
    },
    {
        Title: 'The Godfather',
        Year: '1972',
        imdbRating: '9.2',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
        Plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
        Response: 'True'
    },
    {
        Title: 'Fight Club',
        Year: '1999',
        imdbRating: '8.8',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMmEzNTkxYjQtZTc0MC00YTVjLTg5ZTEtZWMwOWVlYzY0NWIwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
        Plot: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.',
        Response: 'True'
    },
    {
        Title: 'Forrest Gump',
        Year: '1994',
        imdbRating: '8.8',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg',
        Plot: 'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate, and other historical events unfold through the perspective of an Alabama man with an IQ of 75.',
        Response: 'True'
    },
    {
        Title: 'The Shawshank Redemption',
        Year: '1994',
        imdbRating: '9.3',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg',
        Plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
        Response: 'True'
    },
    {
        Title: 'Titanic',
        Year: '1997',
        imdbRating: '7.9',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDctY2E5My00YTliLWI4YjAtMTM0YzY5YzU5YzU5XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
        Plot: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.',
        Response: 'True'
    },
    {
        Title: 'Avengers: Endgame',
        Year: '2019',
        imdbRating: '8.4',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg',
        Plot: 'After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more.',
        Response: 'True'
    },
    {
        Title: 'Spider-Man: No Way Home',
        Year: '2021',
        imdbRating: '8.3',
        Type: 'movie',
        Poster: 'https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRmYjAxZTU3NzBiXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg',
        Plot: 'With Spider-Man\'s identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.',
        Response: 'True'
    }
];

// Example movies to display immediately (first 6)
const exampleMovies = allExampleMovies.slice(0, 6);

// Popular movies to fetch from API
const popularMovies = [
    'The Matrix',
    'Inception',
    'The Dark Knight',
    'Pulp Fiction',
    'Fight Club',
    'Interstellar',
    'The Godfather',
    'Forrest Gump',
    'The Shawshank Redemption',
    'Titanic'
];

// DOM elements
const moviesContainer = document.getElementById('moviesContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const noResults = document.getElementById('noResults');
const trailerModal = document.getElementById('trailerModal');
const trailerContainer = document.getElementById('trailerContainer');
const modalMovieInfo = document.getElementById('modalMovieInfo');
const closeModal = document.querySelector('.close-modal');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Show example movies immediately
    displayMovies(exampleMovies);
    loading.style.display = 'none';
    
    // Then try to load from API
    loadPopularMovies();
    
    // Search functionality
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Modal close functionality
    if (closeModal) {
        closeModal.addEventListener('click', closeTrailerModal);
    }
    
    // Close modal when clicking outside
    if (trailerModal) {
        trailerModal.addEventListener('click', (e) => {
            if (e.target === trailerModal) {
                closeTrailerModal();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && trailerModal.classList.contains('show')) {
            closeTrailerModal();
        }
    });
});

// Load popular movies on page load
async function loadPopularMovies() {
    // Don't show loading if we already have example movies
    if (moviesContainer.children.length === 0) {
        loading.style.display = 'block';
    }
    noResults.style.display = 'none';
    
    try {
        const moviePromises = popularMovies.map(movie => fetchMovie(movie));
        const movies = await Promise.all(moviePromises);
        const validMovies = movies.filter(movie => movie && movie.Response !== 'False');
        
        if (validMovies.length > 0) {
            // Combine with example movies or replace
            displayMovies(validMovies);
        }
        // If API fails, keep example movies visible
    } catch (error) {
        console.error('Error loading movies:', error);
        // Keep example movies if API fails
    } finally {
        loading.style.display = 'none';
    }
}

// Handle search
async function handleSearch() {
    const searchTerm = searchInput.value.trim();
    
    if (!searchTerm) {
        displayMovies(exampleMovies);
        return;
    }
    
    loading.style.display = 'block';
    moviesContainer.innerHTML = '';
    noResults.style.display = 'none';
    
    try {
        const movies = await searchMovies(searchTerm);
        loading.style.display = 'none';
        
        if (movies && movies.length > 0) {
            displayMovies(movies);
        } else {
            showNoResults();
        }
    } catch (error) {
        console.error('Error searching movies:', error);
        loading.style.display = 'none';
        showNoResults();
    }
}

// Search movies
async function searchMovies(searchTerm) {
    const searchLower = searchTerm.toLowerCase();
    
    // First, try local search in example movies
    const localResults = allExampleMovies.filter(movie => 
        movie.Title.toLowerCase().includes(searchLower)
    );
    
    if (localResults.length > 0) {
        console.log('Found movies locally:', localResults.length);
    }
    
    // Try API search
    try {
        // First try search endpoint
        const searchResponse = await fetch(`${API_URL}s=${encodeURIComponent(searchTerm)}`);
        
        if (!searchResponse.ok) {
            throw new Error(`HTTP error! status: ${searchResponse.status}`);
        }
        
        const searchData = await searchResponse.json();
        
        if (searchData.Response === 'True' && searchData.Search && searchData.Search.length > 0) {
            // Fetch detailed info for each movie (limit to 12 for better performance)
            const moviePromises = searchData.Search.slice(0, 12).map(movie => 
                fetchMovie(movie.imdbID)
            );
            const movies = await Promise.all(moviePromises);
            const validMovies = movies.filter(movie => movie && movie.Response !== 'False');
            
            if (validMovies.length > 0) {
                return validMovies;
            }
        }
        
        // If search fails, try direct title search
        const directResponse = await fetch(`${API_URL}t=${encodeURIComponent(searchTerm)}&plot=short`);
        
        if (directResponse.ok) {
            const directData = await directResponse.json();
            
            if (directData.Response === 'True') {
                return [directData];
            }
        }
    } catch (error) {
        console.error('API search error:', error);
        // Continue to fallback
    }
    
    // Fallback to local search if API fails
    if (localResults.length > 0) {
        return localResults;
    }
    
    return [];
}

// Fetch single movie details
async function fetchMovie(identifier) {
    try {
        // If it looks like an IMDB ID (starts with 'tt'), use ID endpoint
        if (identifier.startsWith('tt')) {
            const response = await fetch(`${API_URL}i=${identifier}&plot=short`);
            const data = await response.json();
            if (data.Response === 'True') {
                return data;
            }
        }
        
        // Otherwise, try searching by title
        const response = await fetch(`${API_URL}t=${encodeURIComponent(identifier)}&plot=short`);
        const data = await response.json();
        if (data.Response === 'True') {
            return data;
        }
        
        return null;
    } catch (error) {
        console.error('Error fetching movie:', error);
        return null;
    }
}

// Display movies in grid
function displayMovies(movies) {
    moviesContainer.innerHTML = '';
    
    movies.forEach(movie => {
        if (movie && movie.Response !== 'False') {
            const movieCard = createMovieCard(movie);
            moviesContainer.appendChild(movieCard);
        }
    });
}

// Create movie card element
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const poster = movie.Poster && movie.Poster !== 'N/A' 
        ? movie.Poster 
        : null;
    
    const posterHTML = poster 
        ? `<img src="${poster}" alt="${movie.Title}" class="movie-poster" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
        : '';
    
    const fallbackPoster = !poster 
        ? `<div class="movie-poster">🎬</div>`
        : `<div class="movie-poster" style="display: none;">🎬</div>`;
    
    const rating = movie.imdbRating && movie.imdbRating !== 'N/A' 
        ? movie.imdbRating 
        : 'N/A';
    
    card.innerHTML = `
        ${posterHTML}
        ${fallbackPoster}
        <div class="movie-info">
            <h2 class="movie-title">${movie.Title || 'Unknown Title'}</h2>
            <p class="movie-year">${movie.Year || 'Unknown Year'}</p>
            <span class="movie-type">${movie.Type || 'movie'}</span>
            <div class="movie-rating">
                <span class="star">⭐</span>
                <span>${rating}</span>
            </div>
        </div>
    `;
    
    // Add click event to show trailer
    card.addEventListener('click', () => {
        showTrailer(movie);
    });
    
    return card;
}

// Show no results message
function showNoResults() {
    moviesContainer.innerHTML = '';
    noResults.style.display = 'block';
}

// Show trailer modal
async function showTrailer(movie) {
    if (!trailerModal || !trailerContainer || !modalMovieInfo) return;
    
    // Show modal
    trailerModal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Display movie info
    const rating = movie.imdbRating && movie.imdbRating !== 'N/A' ? movie.imdbRating : 'N/A';
    modalMovieInfo.innerHTML = `
        <h2>${movie.Title || 'Unknown Title'}</h2>
        <p><strong>Year:</strong> ${movie.Year || 'Unknown'} | <strong>Rating:</strong> ⭐ ${rating}</p>
        <p>${movie.Plot || 'No plot available'}</p>
    `;
    
    // Clear previous trailer
    trailerContainer.innerHTML = '<div class="loading-trailer">Loading trailer...</div>';
    
    // Fetch and display trailer
    try {
        const trailerId = await fetchTrailerId(movie.Title, movie.Year);
        if (trailerId && !trailerId.startsWith('SEARCH:')) {
            // Use direct trailer embed for movies in our map
            trailerContainer.innerHTML = `
                <iframe 
                    src="https://www.youtube.com/embed/${trailerId}?autoplay=1&rel=0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            `;
        } else {
            // Show YouTube search option for other movies
            const searchQuery = encodeURIComponent(`${movie.Title} ${movie.Year || ''} official trailer`);
            trailerContainer.innerHTML = `
                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 2rem;">
                    <div style="text-align: center; color: white;">
                        <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">🎬 Watch Trailer</h3>
                        <p style="margin-bottom: 2rem; opacity: 0.9;">Click the button below to search for "${movie.Title}" trailer on YouTube</p>
                        <a href="https://www.youtube.com/results?search_query=${searchQuery}" 
                           target="_blank" 
                           style="color: white; text-decoration: none; background: #ff0000; padding: 15px 30px; border-radius: 30px; font-weight: bold; font-size: 1.1rem; display: inline-block; transition: all 0.3s; box-shadow: 0 4px 15px rgba(0,0,0,0.3);"
                           onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 6px 20px rgba(0,0,0,0.4)';"
                           onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 4px 15px rgba(0,0,0,0.3)';">
                            ▶️ Watch on YouTube
                        </a>
                    </div>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading trailer:', error);
        const searchQuery = encodeURIComponent(`${movie.Title} ${movie.Year || ''} official trailer`);
        trailerContainer.innerHTML = `
            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 2rem;">
                <div style="text-align: center; color: white;">
                    <p style="margin-bottom: 2rem;">Error loading trailer.</p>
                    <a href="https://www.youtube.com/results?search_query=${searchQuery}" 
                       target="_blank" 
                       style="color: white; text-decoration: none; background: #ff0000; padding: 15px 30px; border-radius: 30px; font-weight: bold; font-size: 1.1rem; display: inline-block;">
                        🔍 Search Trailer on YouTube
                    </a>
                </div>
            </div>
        `;
    }
}

// Fetch trailer ID from YouTube
async function fetchTrailerId(movieTitle, movieYear) {
    try {
        // Trailer map for popular movies (known trailer IDs)
        const trailerMap = {
            'The Matrix': 'vKQi3bB1ekc',
            'Inception': 'YoHD9XEInc0',
            'The Dark Knight': 'EXeTwQWrcwY',
            'Pulp Fiction': 's7EdQ4FqbhY',
            'Interstellar': 'zSWdZVtGT14',
            'The Godfather': 'sY1S34973zA',
            'Fight Club': 'qtRKdVHc-cE',
            'Forrest Gump': 'bLvqoHBptjg',
            'The Shawshank Redemption': '6hB3S9bIaco',
            'Titanic': 'kVrqfYjkTdQ',
            'Avengers: Endgame': 'TcMBFSGVi1c',
            'Spider-Man: No Way Home': 'JfVOs4VSpmA'
        };
        
        // Check if we have a mapped trailer
        if (trailerMap[movieTitle]) {
            return trailerMap[movieTitle];
        }
        
        // Try to search YouTube using a public API or embed search
        // Using YouTube's search embed (no API key needed)
        // This will show a search results page that can be embedded
        const searchQuery = encodeURIComponent(`${movieTitle} ${movieYear || ''} official trailer`);
        
        // Return a special identifier to use YouTube search embed
        return `SEARCH:${searchQuery}`;
    } catch (error) {
        console.error('Error fetching trailer ID:', error);
        return null;
    }
}

// Close trailer modal
function closeTrailerModal() {
    if (trailerModal) {
        trailerModal.classList.remove('show');
        document.body.style.overflow = 'auto';
        
        // Stop video when closing
        const iframe = trailerContainer.querySelector('iframe');
        if (iframe) {
            iframe.src = '';
        }
    }
}

