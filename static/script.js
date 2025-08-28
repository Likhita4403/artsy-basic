const searchIcon = document.getElementById("search-icon");   
searchIcon.addEventListener("click", search);

 
const clearIcon = document.getElementById("clear-icon");   
clearIcon.addEventListener("click", clearInput);


function search(event) {
  event.preventDefault();
  const searchInput = document.getElementById("artist-input");  
  const loadingIndicator = document.getElementById("loading");

  if (!searchInput.checkValidity()) {
    searchInput.reportValidity(); // Showing browser's validation message for empty input
    return;
  }
  console.log("search Input is ", searchInput);
  console.log("clear icon is loaded as ", clearIcon);
  console.log("search icon is loaded as ",searchIcon);
  console.log("loadingIndicator is loaded as ",loadingIndicator);

  fetchSearchResults(searchInput.value, loadingIndicator);
}

function fetchSearchResults(q) {
  const loadingSearch = document.getElementById("loading-search");
  const resultsDiv = document.getElementById("results");
  const zeroResultsDiv = document.getElementById("zero-results")
  const artistDiv = document.getElementById("artist-details");

  // Clear previous results before showing loading
  if(resultsDiv) resultsDiv.innerHTML = "";
  if(zeroResultsDiv) zeroResultsDiv.innerHTML = "";
  loadingSearch.style.display = "block"; 
  if(artistDiv) 
    { artistDiv.innerHTML = "";
      artistDiv.style.display = "none";
    }

  let searchUrl = `../search?q=${q}`;
  fetch(searchUrl)
    .then(response => response.json())
    .then(jsonData => {
      loadingSearch.style.display = "none"; // Hide loading
      handleSearchResults(jsonData);
    })
    .catch(err => {
      loadingSearch.style.display = "none";
      console.log("Error in search query");
    });
}


function handleSearchResults(data) {
  const zeroResultsDiv = document.getElementById("zero-results");
  const resultsDiv = document.getElementById("results");

  resultsDiv.innerHTML = "";

  if (data.length === 0) {
    resultsDiv.style.display = "none";
    zeroResultsDiv.innerHTML = `<p>No results found</p>`;
    zeroResultsDiv.style.display = "block";
  } else {
    resultsDiv.style.display = "flex";
    zeroResultsDiv.style.display = "none";
    data.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
          <img src="${item.image}" alt="${item.name}">
          <h2>${item.name}</h2>
      `;
      card.setAttribute("data-artist-id", item.id);

      card.addEventListener("click", () => {
        document.querySelectorAll(".card").forEach(c => c.classList.remove("selected"));
        
        card.classList.add("selected");

        fetchArtistDetails(item.id);
      });

      resultsDiv.appendChild(card);
    });
  }
}

function fetchArtistDetails(id) {
  const loadingArtist = document.getElementById("loading-artist");
  const artistDiv = document.getElementById("artist-details");
  if(artistDiv) artistDiv.innerHTML = "";
  loadingArtist.style.display = "block";

  let fetchArtistUrl = `../artist/${id}`;
  fetch(fetchArtistUrl)
    .then(response => response.json())
    .then(jsonData => {
      loadingArtist.style.display = "none";
      console.log(jsonData)
      handleArtistResults(jsonData);
    })
    .catch(err => {
      loadingArtist.style.display = "none";
      console.log("Error fetching artist data");
    });
}

function handleArtistResults(data) {
  const artistDiv = document.getElementById("artist-details");
  artistDiv.innerHTML = ""; 

  if (data.length === 0) {
    console.log("No Biography, No Birth Year, No Death Year");
  } else {

    const card = document.createElement("div");
    card.className = "artist-info";

    card.innerHTML = `
      <span><h2>${data.name} (${data.birthday} - ${data.deathday})</h2></span>
      <h3>${data.nationality}</h3>
      <p>${data.biography}</p>
    `;
    if(artistDiv){
      artistDiv.appendChild(card);
      artistDiv.style.display = "block";
    }
  }
}

function clearInput(){
  document.getElementById("artist-input").value = "";
}
