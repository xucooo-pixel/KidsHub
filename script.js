// სატესტო მონაცემები პლატფორმისთვის
const spacesData = [
  {
    id: 1,
    title: "ბუღალო - დაბადების დღის ცენტრი",
    category: "party",
    age: "kid",
    location: "saburtalo",
    price: "450 ₾",
    icon: "🎂",
    bg: "#ffe5ec",
  },
  {
    id: 2,
    title: "დელფინი - საცურაო აუზი",
    category: "sport",
    age: "toddler",
    location: "vake",
    price: "120 ₾ / თვე",
    icon: "🏊",
    bg: "#e8f0fe",
  },
  {
    id: 3,
    title: "პიკასო - ხატვის სტუდია",
    category: "art",
    age: "teen",
    location: "gldani",
    price: "90 ₾ / თვე",
    icon: "🎨",
    bg: "#e6fffa",
  },
  {
    id: 4,
    title: "ნინძები - კარატეს სექცია",
    category: "sport",
    age: "kid",
    location: "saburtalo",
    price: "100 ₾ / თვე",
    icon: "🥋",
    bg: "#e8f0fe",
  },
  {
    id: 5,
    title: "ჰეფი ლენდ - გასართობი პარკი",
    category: "party",
    age: "toddler",
    location: "vake",
    price: "350 ₾",
    icon: "🎪",
    bg: "#ffe5ec",
  },
];

// ელემენტების წამოღება DOM-იდან
const spacesGrid = document.getElementById("spacesGrid");
const searchBtn = document.getElementById("searchBtn");
const categorySelect = document.getElementById("category");
const ageSelect = document.getElementById("age");
const locationSelect = document.getElementById("location");

// ფუნქცია: ბარათების რენდერი
function renderSpaces(data) {
  spacesGrid.innerHTML = "";

  if (data.length === 0) {
    spacesGrid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; color: #777;">სამწუხაროდ, მოცემული ფილტრებით სივრცეები ვერ მოიძებნა.</p>';
    return;
  }

  data.forEach((space) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
            <div class="card-img-placeholder" style="background-color: ${space.bg}">${space.icon}</div>
            <div class="card-body">
                <span class="card-tag tag-${space.category}">${space.category === "party" ? "დაბადების დღე" : space.category === "sport" ? "სპორტი" : "განვითარება"}</span>
                <h3 class="card-title">${space.title}</h3>
                <p class="card-info">📍 ${space.location.toUpperCase()} | 👶 ${space.age === "toddler" ? "1-4 წწ" : space.age === "kid" ? "5-9 წწ" : "10+ წწ"}</p>
                <div class="card-footer">
                    <span class="card-price">${space.price}</span>
                    <button class="btn-book" onclick="alert('ონლაინ დაჯავშნის პროცესი დაწყებულია!')">დაჯავშნა</button>
                </div>
            </div>
        `;
    spacesGrid.appendChild(card);
  });
}

// ფილტრაციის ლოგიკა
function filterSpaces() {
  const category = categorySelect.value;
  const age = ageSelect.value;
  const location = locationSelect.value;

  const filtered = spacesData.filter((space) => {
    return (
      (category === "all" || space.category === category) &&
      (age === "all" || space.age === age) &&
      (location === "all" || space.location === location)
    );
  });

  renderSpaces(filtered);
}

searchBtn.addEventListener("click", filterSpaces);

// --- პირადი ასისტენტის ჩატის ფუნქციონალი ---
const chatHeader = document.getElementById("chatHeader");
const assistantWidget = document.getElementById("assistantWidget");
const sendBtn = document.getElementById("sendBtn");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

// ჩატის გახსნა/დაკეტვა
chatHeader.addEventListener("click", () => {
  assistantWidget.classList.toggle("collapsed");
  const icon = chatHeader.querySelector(".toggle-icon");
  icon.textContent = assistantWidget.classList.contains("collapsed")
    ? "▲"
    : "▼";
});

// საწყის ეტაპზე იყოს დაკეცილი
assistantWidget.classList.add("collapsed");

// შეტყობინების გაგზავნა
function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  // მომხმარებლის შეტყობინება
  const userDiv = document.createElement("div");
  userDiv.classList.add("message", "user");
  userDiv.textContent = text;
  chatMessages.appendChild(userDiv);

  chatInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // ასისტენტის ავტომატური პასუხის სიმულაცია (1 წამში)
  setTimeout(() => {
    const assistantDiv = document.createElement("div");
    assistantDiv.classList.add("message", "assistant");
    assistantDiv.textContent =
      "მადლობა მოწერისთვის! თქვენი პირადი ასისტენტი უკვე ამუშავებს მონაცემებს და რამდენიმე წუთში დაგიკავშირდებათ მზა განრიგით.";
    chatMessages.appendChild(assistantDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 1000);
}

sendBtn.addEventListener("click", sendMessage);
chatInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

// პირველადი ჩატვირთვა
renderSpaces(spacesData);

<img src="images/kidshub-logo.png" alt="KidsHub Logo"></img>;
