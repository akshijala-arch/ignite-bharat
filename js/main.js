const modal = document.getElementById('modal');
const list = document.getElementById('employee-list');

// 1. Clock Logic (formatted like your screenshot)
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true
    }).toLowerCase();
    document.getElementById('clock').innerText = timeString;
}
setInterval(updateClock, 1000);
updateClock();

// 2. Modal Controls
function showModal() { modal.style.display = 'flex'; }
function hideModal() { modal.style.display = 'none'; }

// 3. Add Leader Logic
function addLeader() {
    const fName = document.getElementById('firstName').value;
    const lName = document.getElementById('lastName').value;

    if (!fName || !lName) {
        alert("Enter names please!");
        return;
    }

    let photoPath = "img/leader-icon.png";
    if (fName.toLowerCase() === "akshija") { photoPath = "img/akshija.jpg"; }

    const card = `
        <div class="employee-card">
            <img class="user-img" src="${photoPath}" alt="Leader">
            <div class="details">
                <span class="name">${fName} ${lName}</span><br>
                <span class="title">Ignite Bharat Leader</span><br>
                <span class="company">Ignite Bharat</span>
            </div>
        </div>`;

    list.insertAdjacentHTML('beforeend', card);
    hideModal();

    // Update Counter & Progress Bar
    const total = document.querySelectorAll('.employee-card').length;
    document.getElementById('leader-count').innerText = total;

    let percent = (total / 10) * 100;
    document.getElementById('progress-bar').style.width = (percent > 100 ? 100 : percent) + "%";

    // Clear inputs
    document.getElementById('firstName').value = '';
    document.getElementById('lastName').value = '';
}
