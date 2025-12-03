// =========================
// FETCH TRENDING CRYPTO DATA (LIVE API)
// =========================

const trendingRows = document.querySelectorAll(".trending-row");

async function loadTrendingData() {
    try {
        const res = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&sparkline=false");
        const data = await res.json();

        data.forEach((coin, index) => {
            const row = trendingRows[index];
            if (row) {
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${coin.name} (${coin.symbol.toUpperCase()})</td>
                    <td>$${coin.current_price.toLocaleString()}</td>
                    <td style="color: ${coin.price_change_percentage_24h >= 0 ? '#00ff9f' : '#ff4e4e'};">
                        ${coin.price_change_percentage_24h >= 0 ? "↑" : "↓"} 
                        ${Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                    </td>
                    <td>${coin.market_cap_rank ? "Market Rank: " + coin.market_cap_rank : "N/A"}</td>
                `;
            }
        });

    } catch (err) {
        console.log("Error fetching API:", err);
    }
}

loadTrendingData();


// =========================
// SEARCH FUNCTIONALITY
// =========================
const searchInput = document.querySelector(".search-bar");
const searchBtn = document.querySelector(".search-button");
const tableRows = document.querySelectorAll("table tr");

function filterTable() {
    const query = searchInput.value.toLowerCase();

    tableRows.forEach(row => {
        const rowText = row.innerText.toLowerCase();
        if (rowText.includes(query)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

searchBtn.addEventListener("click", filterTable);
searchInput.addEventListener("keyup", filterTable);


// =========================
// ROW HIGHLIGHT
// =========================
tableRows.forEach(row => {
    row.addEventListener("click", () => {
        row.classList.toggle("active-row");
    });
});