function solveHistory() {
    const items = JSON.parse(localStorage.getItem('times') || '[]');
    if(items && items.length > 0) {       
        document.getElementById('history-body').innerHTML = items.map((solve, index) => `
            <tr>
              <td>${index + 1}</td>
              <td>${solve.time}</td>
              <td>${solve.scramble}</td>
              <td>${solve.date}</td>
              <td>
                <button class="delete-btn px-3 py-1 text-xs bg-red-900 hover:bg-red-800 text-red-200 rounded-lg border border-red-800 transition-colors">Delete</button>
              </td>
            </tr>
        `).join('');
    }
    else
        document.getElementById('history-body').innerHTML = '';
}

document.addEventListener('DOMContentLoaded', solveHistory);

const table = document.getElementById('history-table');
table.addEventListener('click', (event) => {
    if(event.target.tagName === 'BUTTON') {
        const row = event.target.closest('tr');
        const rowIndex = row.rowIndex;

        const items = JSON.parse(localStorage.getItem('times') || '[]');
        if(items && items.length > 0) {
            items.splice(rowIndex - 1, 1);
            localStorage.setItem('times', JSON.stringify(items));
        }

        solveHistory();
    }
})

document.getElementById('clear-history-btn').addEventListener('click', () => {
    document.getElementById('history-body').replaceChildren();
    localStorage.removeItem('times');
})