const input = document.getElementById('searchInput');
const loader = document.getElementById('loader');
const table = document.getElementById('resultsTable');
const tableBody = table.querySelector('tbody');
const noResultsMessage = document.getElementById('noResultsMessage');

input.addEventListener('input', function () {
    const query = input.value.trim();

    
    if (query === '') {
        table.style.display = 'none';
        noResultsMessage.style.display = 'none';
        loader.style.display = 'none';
        return;
    }

    loader.style.display = 'block';
    table.style.display = 'none';
    noResultsMessage.style.display = 'none';

    fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song`)
        .then(response => response.json())
        .then(data => {
            loader.style.display = 'none';
            tableBody.innerHTML = '';

            if (data.results.length === 0) {
                noResultsMessage.style.display = 'block';
                return;
            }

            data.results.forEach(item => {
                const row = document.createElement('tr');

                const songCell = document.createElement('td');
                songCell.textContent = item.trackName;

                const artistCell = document.createElement('td');
                artistCell.textContent = item.artistName;

                row.appendChild(songCell);
                row.appendChild(artistCell);
                tableBody.appendChild(row);
            });

            table.style.display = 'table';
        })
        .catch(error => {
            loader.style.display = 'none';
            console.error('Greška prilikom dohvaćanja podataka:', error);
        });
});
