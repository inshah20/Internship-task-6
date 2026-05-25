const notificationContainer =
document.getElementById("notificationContainer");

const notificationCount =
document.getElementById("notificationCount");

const clearBtn =
document.getElementById("clearBtn");

const themeToggle =
document.getElementById("themeToggle");

let count = 0;


themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeToggle.innerHTML =
        `<i class="bi bi-sun-fill"></i>`;

    }

    else{

        themeToggle.innerHTML =
        `<i class="bi bi-moon-stars-fill"></i>`;

    }

});



const socket =
new WebSocket("wss://echo.websocket.events");



socket.onopen = () => {

    addNotification(
        "🟢 Connected Successfully",
        "WebSocket backend connection active"
    );

 

    setInterval(() => {

        const messages = [

            "🚀 New Deployment Completed",
            "📦 New Order Received",
            "💬 New Message Arrived",
            "📈 Traffic Increased",
            "🔥 Server Load Increased",
            "🛒 Cart Updated",
            "✅ Payment Successful",
            "🔔 New Alert Generated"

        ];

        const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

        socket.send(randomMessage);

    },4000);

};



socket.onmessage = (event) => {

    addNotification(
        event.data,
        "Live update received from server"
    );

};



function addNotification(title, subtitle){

    count++;

    notificationCount.innerText = count;

    const div = document.createElement("div");

    div.classList.add("notification-item");

    div.innerHTML = `

        <div class="d-flex justify-content-between align-items-start gap-3">

            <div>

                <h5 class="fw-bold mb-2">
                    ${title}
                </h5>

                <p class="mb-2 text-light">
                    ${subtitle}
                </p>

                <span class="notification-time">
                    ${new Date().toLocaleTimeString()}
                </span>

            </div>

            <span class="badge bg-danger">
                LIVE
            </span>

        </div>

    `;

    notificationContainer.prepend(div);

}


clearBtn.addEventListener("click", () => {

    notificationContainer.innerHTML = "";

    count = 0;

    notificationCount.innerText = count;

});