function showLetter() {
    document.getElementById("letter").style.display = "block";
}

function sayYes() {
    alert("You just made me the happiest person alive. Now just be mine forever and be happy with me. Forever stay with me 💖");
}

const messagesData = {
    valentine: {
        title: "Why I Should Be Your Valentine 💘",
        messages: [
            "Because I choose you, every single day ❤️",
            "Because I listen, even when things get hard",
            "Because loving you makes me a better person",
            "Because I don’t want just a Valentine — I want YOU",
            "I want to have your heart entirely for mine"
        ]
    },

    spend: {
        title: "How I’ll Spend Valentine With You 💝",
        messages: [
            "Any how you like",
            "I will buy anything you like",
            "I will play and fun",
            "I will do anything you like"
        ]
    },

    future: {
        title: "My Future Plans With You 💍",
        messages: [
            "I see you in my future, clearly and honestly",
            "I want to grow, learn, and build life with you",
            "Through fights, smiles, silence, and love",
            "I want a future where we always choose each other",
            "I want to marry you and make you mine"
        ]
    }
};

function openChat(type) {
    document.getElementById("chatOverlay").style.display = "block";
    document.getElementById("chatBox").style.display = "block";

    document.getElementById("chatTitle").innerText = messagesData[type].title;

    const container = document.getElementById("chatMessages");
    container.innerHTML = "";

    messagesData[type].messages.forEach((msg, i) => {
        setTimeout(() => {
            const div = document.createElement("div");
            div.className = "message";
            div.innerText = msg;
            container.appendChild(div);
        }, i * 400);
    });
}

function closeChat() {
    document.getElementById("chatOverlay").style.display = "none";
    document.getElementById("chatBox").style.display = "none";
}

function openBook() {
    const book = document.getElementById("loveBook");
    book.style.display = "block";
    setTimeout(() => book.classList.add("open"), 50);
}

function openHeart() {
    document.getElementById("popupOverlay").style.display = "block";
    const popup = document.getElementById("heartPopup");
    popup.style.display = "block";

    setTimeout(() => popup.classList.add("show"), 10);
}

function closeHeart() {
    const popup = document.getElementById("heartPopup");
    popup.classList.remove("show");

    setTimeout(() => {
        popup.style.display = "none";
        document.getElementById("popupOverlay").style.display = "none";
    }, 400);
}

function openVoice() {
    document.getElementById("voiceOverlay").style.display = "block";
    const popup = document.getElementById("voicePopup");
    popup.style.display = "block";

    setTimeout(() => {
        popup.classList.add("show");
    }, 10);

    // Play voice AFTER popup animation
    setTimeout(() => {
        document.getElementById("voiceAudio").play();
    }, 600);
}

function closeVoice() {
    const popup = document.getElementById("voicePopup");
    popup.classList.remove("show");

    const audio = document.getElementById("voiceAudio");
    audio.pause();
    audio.currentTime = 0;

    setTimeout(() => {
        popup.style.display = "none";
        document.getElementById("voiceOverlay").style.display = "none";
    }, 400);
}
