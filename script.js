// Movie API - Using OMDB API
// IMPORTANT: The 'demo' key has limitations. For best results, get a FREE API key:
// 1. Go to http://www.omdbapi.com/apikey.aspx
// 2. Request a free API key (takes 1-2 minutes)
// 3. Replace 'demo' below with your API key
const API_KEY = 'demo'; // ⚠️ Replace with your API key for unlimited searches!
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

// Popular search terms to get diverse movies from around the world
const popularSearchTerms = [
    'action', 'comedy', 'drama', 'horror', 'sci-fi', 'thriller',
    'romance', 'adventure', 'fantasy', 'crime', 'mystery', 'animation',
    'superhero', 'war', 'western', 'documentary', 'musical', 'family'
];

// Popular movie titles to fetch from API
const popularMovies = [
    'The Matrix', 'Inception', 'The Dark Knight', 'Pulp Fiction', 'Fight Club',
    'Interstellar', 'The Godfather', 'Forrest Gump', 'The Shawshank Redemption', 'Titanic',
    'Avatar', 'Avengers', 'Spider-Man', 'Batman', 'Iron Man', 'Jurassic Park',
    'Star Wars', 'Harry Potter', 'Lord of the Rings', 'The Lion King', 'Frozen',
    'Toy Story', 'Finding Nemo', 'Shrek', 'The Incredibles', 'Up', 'Wall-E'
];

// DOM elements
const moviesContainer = document.getElementById('moviesContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const noResults = document.getElementById('noResults');
const resultsInfo = document.getElementById('resultsInfo');
const resultsCount = document.getElementById('resultsCount');
const trailerModal = document.getElementById('trailerModal');
const trailerContainer = document.getElementById('trailerContainer');
const modalMovieInfo = document.getElementById('modalMovieInfo');
const closeModal = document.querySelector('.close-modal');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Show example movies immediately
    displayMovies(exampleMovies);
    loading.style.display = 'none';
    
    // Load movies from around the world
    loadMoviesFromWorld();
    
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

// Load movies from around the world - searches multiple categories
async function loadMoviesFromWorld() {
    loading.style.display = 'block';
    loading.textContent = 'Loading movies from around the world...';
    noResults.style.display = 'none';
    
    let allLoadedMovies = [...exampleMovies]; // Start with example movies
    const maxMoviesToLoad = 50; // Load up to 50 movies
    
    try {
        // Strategy 1: Search by popular genres/categories
        console.log('Loading movies by categories...');
        const categorySearches = popularSearchTerms.slice(0, 5); // Search first 5 categories
        
        for (const category of categorySearches) {
            if (allLoadedMovies.length >= maxMoviesToLoad) break;
            
            try {
                const searchUrl = `${API_URL}s=${encodeURIComponent(category)}&page=1`;
                const response = await fetch(searchUrl);
                
                if (response.ok) {
                    const data = await response.json();
                    if (data.Response === 'True' && data.Search) {
                        // Take first 3-5 movies from each category
                        const categoryMovies = data.Search.slice(0, 5).map(movie => ({
                            Title: movie.Title,
                            Year: movie.Year,
                            imdbID: movie.imdbID,
                            Type: movie.Type,
                            Poster: movie.Poster,
                            imdbRating: 'N/A',
                            Plot: '',
                            Response: 'True'
                        }));
                        
                        // Add unique movies only
                        const existingTitles = new Set(allLoadedMovies.map(m => m.Title));
                        const newMovies = categoryMovies.filter(m => !existingTitles.has(m.Title));
                        allLoadedMovies = allLoadedMovies.concat(newMovies);
                        
                        if (allLoadedMovies.length >= maxMoviesToLoad) break;
                    }
                }
            } catch (err) {
                console.error(`Error loading category ${category}:`, err);
            }
        }
        
        // Strategy 2: Search by popular movie titles
        console.log('Loading popular movies...');
        const titleSearches = popularMovies.slice(0, 20);
        
        for (const title of titleSearches) {
            if (allLoadedMovies.length >= maxMoviesToLoad) break;
            
            try {
                const movieData = await fetchMovie(title);
                if (movieData && movieData.Response === 'True') {
                    const existingTitles = new Set(allLoadedMovies.map(m => m.Title));
                    if (!existingTitles.has(movieData.Title)) {
                        allLoadedMovies.push(movieData);
                    }
                }
            } catch (err) {
                console.error(`Error loading movie ${title}:`, err);
            }
        }
        
        // Strategy 3: Search for popular movie franchises/series
        console.log('Loading movie franchises...');
        const franchises = ['Marvel', 'DC', 'Star Wars', 'Harry Potter', 'Fast and Furious', 'Mission Impossible'];
        
        for (const franchise of franchises) {
            if (allLoadedMovies.length >= maxMoviesToLoad) break;
            
            try {
                const searchUrl = `${API_URL}s=${encodeURIComponent(franchise)}&page=1`;
                const response = await fetch(searchUrl);
                
                if (response.ok) {
                    const data = await response.json();
                    if (data.Response === 'True' && data.Search) {
                        const franchiseMovies = data.Search.slice(0, 3).map(movie => ({
                            Title: movie.Title,
                            Year: movie.Year,
                            imdbID: movie.imdbID,
                            Type: movie.Type,
                            Poster: movie.Poster,
                            imdbRating: 'N/A',
                            Plot: '',
                            Response: 'True'
                        }));
                        
                        const existingTitles = new Set(allLoadedMovies.map(m => m.Title));
                        const newMovies = franchiseMovies.filter(m => !existingTitles.has(m.Title));
                        allLoadedMovies = allLoadedMovies.concat(newMovies);
                        
                        if (allLoadedMovies.length >= maxMoviesToLoad) break;
                    }
                }
            } catch (err) {
                console.error(`Error loading franchise ${franchise}:`, err);
            }
        }
        
        // Limit to maxMoviesToLoad
        allLoadedMovies = allLoadedMovies.slice(0, maxMoviesToLoad);
        
        // Fetch details for first 20 movies for better info
        console.log(`Fetching details for ${Math.min(20, allLoadedMovies.length)} movies...`);
        const moviesToDetail = allLoadedMovies.slice(0, 20);
        const detailPromises = moviesToDetail.map((movie, index) => {
            if (movie.imdbID && movie.imdbID.startsWith('tt')) {
                return fetchMovie(movie.imdbID).then(details => {
                    if (details && details.Response === 'True') {
                        return { ...movie, ...details };
                    }
                    return movie;
                }).catch(() => movie);
            }
            return movie;
        });
        
        const detailedMovies = await Promise.all(detailPromises);
        const remainingMovies = allLoadedMovies.slice(20);
        allLoadedMovies = [...detailedMovies, ...remainingMovies];
        
        // Display all loaded movies
        if (allLoadedMovies.length > 0) {
            displayMovies(allLoadedMovies);
            resultsInfo.style.display = 'block';
            resultsCount.textContent = `Showing ${allLoadedMovies.length} movies from around the world`;
            console.log(`Loaded ${allLoadedMovies.length} movies successfully!`);
        }
        
    } catch (error) {
        console.error('Error loading movies from world:', error);
        // Keep example movies visible
    } finally {
        loading.style.display = 'none';
        loading.textContent = 'Loading movies...';
    }
}

// Handle search
async function handleSearch() {
    const searchTerm = searchInput.value.trim();
    
    if (!searchTerm) {
        displayMovies(exampleMovies);
        resultsInfo.style.display = 'none';
        return;
    }
    
    loading.style.display = 'block';
    loading.textContent = 'Searching movies...';
    moviesContainer.innerHTML = '';
    noResults.style.display = 'none';
    resultsInfo.style.display = 'none';
    
    try {
        console.log('Starting search for:', searchTerm);
        const movies = await searchMovies(searchTerm);
        loading.style.display = 'none';
        
        console.log('Search completed, found:', movies ? movies.length : 0, 'movies');
        
        if (movies && movies.length > 0) {
            displayMovies(movies);
            // Show results count
            resultsInfo.style.display = 'block';
            resultsCount.textContent = `Found ${movies.length} movie${movies.length !== 1 ? 's' : ''}`;
        } else {
            console.log('No movies found, showing no results message');
            showNoResults();
        }
    } catch (error) {
        console.error('Error searching movies:', error);
        loading.style.display = 'none';
        loading.textContent = 'Loading movies...';
        showNoResults();
    }
}

// Search movies - fetches all available results from multiple pages
async function searchMovies(searchTerm) {
    const searchLower = searchTerm.toLowerCase();
    
    // First, try local search in example movies
    const localResults = allExampleMovies.filter(movie => 
        movie.Title.toLowerCase().includes(searchLower)
    );
    
    // Try API search - fetch multiple pages for comprehensive results
    try {
        let allMovies = [];
        let totalResults = 0;
        const maxPages = 10; // Fetch up to 10 pages (100 movies)
        
        // Fetch first page to get total results
        const searchUrl = `${API_URL}s=${encodeURIComponent(searchTerm)}&page=1`;
        console.log('Searching:', searchUrl);
        
        const firstPageResponse = await fetch(searchUrl);
        
        if (!firstPageResponse.ok) {
            console.error('API response not OK:', firstPageResponse.status);
            throw new Error(`HTTP error! status: ${firstPageResponse.status}`);
        }
        
        const firstPageData = await firstPageResponse.json();
        console.log('First page response:', firstPageData);
        
        // Check for API errors
        if (firstPageData.Error) {
            console.error('API Error:', firstPageData.Error);
            // If it's just "Movie not found", try direct search
            if (firstPageData.Error.includes('not found') || firstPageData.Error.includes('Too many results')) {
                // Continue to try direct search
            } else {
                throw new Error(firstPageData.Error);
            }
        }
        
        if (firstPageData.Response === 'True' && firstPageData.Search && firstPageData.Search.length > 0) {
            totalResults = parseInt(firstPageData.totalResults) || firstPageData.Search.length;
            allMovies = [...firstPageData.Search];
            
            console.log(`Found ${totalResults} total results, showing first ${allMovies.length}`);
            
            // Calculate how many pages to fetch (max 10 pages = 100 movies)
            const pagesToFetch = Math.min(maxPages, Math.ceil(totalResults / 10));
            
            // Fetch additional pages in parallel (but limit to avoid overwhelming)
            if (pagesToFetch > 1 && pagesToFetch <= 10) {
                const pagePromises = [];
                for (let page = 2; page <= pagesToFetch; page++) {
                    pagePromises.push(
                        fetch(`${API_URL}s=${encodeURIComponent(searchTerm)}&page=${page}`)
                            .then(res => {
                                if (!res.ok) return { Response: 'False' };
                                return res.json();
                            })
                            .then(data => {
                                if (data.Response === 'True' && data.Search) {
                                    return data.Search;
                                }
                                return [];
                            })
                            .catch(err => {
                                console.error(`Error fetching page ${page}:`, err);
                                return [];
                            })
                    );
                }
                
                const additionalPages = await Promise.all(pagePromises);
                additionalPages.forEach(pageResults => {
                    if (pageResults && pageResults.length > 0) {
                        allMovies = allMovies.concat(pageResults);
                    }
                });
            }
            
            // Limit to 100 movies for comprehensive results
            allMovies = allMovies.slice(0, 100);
            
            // Convert search results to full movie format (use search results directly for speed)
            const formattedMovies = allMovies.map(movie => ({
                Title: movie.Title,
                Year: movie.Year,
                imdbID: movie.imdbID,
                Type: movie.Type,
                Poster: movie.Poster,
                imdbRating: 'N/A', // Will be fetched if needed
                Plot: '', // Will be fetched if needed
                Response: 'True'
            }));
            
            // Fetch details for first 20 movies only (for performance)
            // Rest will show with basic info
            const moviesToFetchDetails = formattedMovies.slice(0, 20);
            const detailPromises = moviesToFetchDetails.map(movie => 
                fetchMovie(movie.imdbID).then(details => {
                    if (details && details.Response === 'True') {
                        return { ...movie, ...details };
                    }
                    return movie;
                }).catch(() => movie)
            );
            
            const detailedMovies = await Promise.all(detailPromises);
            const remainingMovies = formattedMovies.slice(20);
            
            return [...detailedMovies, ...remainingMovies];
        }
        
        // If search fails, try direct title search
        console.log('Trying direct title search...');
        const directResponse = await fetch(`${API_URL}t=${encodeURIComponent(searchTerm)}&plot=short`);
        
        if (directResponse.ok) {
            const directData = await directResponse.json();
            console.log('Direct search response:', directData);
            
            if (directData.Response === 'True') {
                return [directData];
            }
        }
    } catch (error) {
        console.error('API search error:', error);
        console.error('Error details:', error.message);
        // Continue to fallback
    }
    
    // Fallback to local search if API fails
    if (localResults.length > 0) {
        console.log('Using local results:', localResults.length);
        return localResults;
    }
    
    console.log('No results found');
    return [];
}

// Fetch single movie details
async function fetchMovie(identifier) {
    try {
        // If it looks like an IMDB ID (starts with 'tt'), use ID endpoint
        if (identifier && identifier.startsWith('tt')) {
            const response = await fetch(`${API_URL}i=${identifier}&plot=short`);
            if (!response.ok) {
                return null;
            }
            const data = await response.json();
            if (data.Response === 'True') {
                return data;
            }
        }
        
        // Otherwise, try searching by title
        if (identifier && typeof identifier === 'string') {
            const response = await fetch(`${API_URL}t=${encodeURIComponent(identifier)}&plot=short`);
            if (!response.ok) {
                return null;
            }
            const data = await response.json();
            if (data.Response === 'True') {
                return data;
            }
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
    
    if (!movies || movies.length === 0) {
        showNoResults();
        return;
    }
    
    movies.forEach(movie => {
        if (movie && movie.Response !== 'False') {
            const movieCard = createMovieCard(movie);
            moviesContainer.appendChild(movieCard);
        }
    });
    
    console.log(`Displayed ${movies.length} movies`);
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

