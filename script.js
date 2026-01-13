// Our event toy box
let events = [
    {
        name: "Birthday Party",
        date: "2026-02-10",
        description: "Fun birthday celebration"
    },
    {
        name: "Tech Seminar",
        date: "2025-12-01",
        description: "Learning new technology"
    }
];

// Show events
function showEvents(list) {
    const eventsDiv = document.getElementById("events");
    eventsDiv.innerHTML = "";

    list.forEach((event, index) => {
        const today = new Date().toISOString().split("T")[0];
        const past = event.date < today ? "past" : "";

        eventsDiv.innerHTML += `
            <div class="event-card ${past}">
                <h3>${event.name}</h3>
                <p>${event.date}</p>
                <p>${event.description}</p>
                <button onclick="deleteEvent(${index})">Delete</button>
            </div>
        `;
    });
}

// Add event
function addEvent() {
    const name = document.getElementById("eventName").value;
    const date = document.getElementById("eventDate").value;
    const desc = document.getElementById("eventDescription").value;
    const warning = document.getElementById("warning");

    if (!name || !date || !desc) {
        warning.innerText = "Please fill all fields!";
        warning.style.color = "red";
        return;
    }

    events.push({ name, date, description: desc });

    // Sort by date
    events.sort((a, b) => new Date(a.date) - new Date(b.date));

    warning.innerText = "";
    showEvents(events);

    // Clear form
    document.getElementById("eventName").value = "";
    document.getElementById("eventDate").value = "";
    document.getElementById("eventDescription").value = "";
}

// Delete event
function deleteEvent(index) {
    events.splice(index, 1);
    showEvents(events);
}

// Search
document.getElementById("search").addEventListener("input", function () {
    const value = this.value.toLowerCase();
    const filtered = events.filter(e =>
        e.name.toLowerCase().includes(value) || e.date.includes(value)
    );
    showEvents(filtered);
});

// First show
showEvents(events);
