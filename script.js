const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");

const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

const loading = document.getElementById("loading");
const count = document.getElementById("count");
const voiceBtn = document.getElementById("voiceBtn");

// Character Counter
inputText.addEventListener("input", () => {
    count.textContent = `${inputText.value.length} Characters`;
});

// Translate
translateBtn.addEventListener("click", async () => {

    const text = inputText.value.trim();

    if (!text) {
        alert("Please enter some text.");
        return;
    }

    loading.style.display = "block";
    outputText.value = "";

    try {

        const response = await fetch("http://localhost:3000/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: text,
                source: sourceLang.value,
                target: targetLang.value
            })
        });

        const data = await response.json();

        console.log(data);

        if (data.success) {
            outputText.value = data.translatedText;
        } else {
            outputText.value = data.error || "Translation Failed";
        }

    } catch (err) {

        console.error(err);

        outputText.value = "Server Error";

    } finally {

        loading.style.display = "none";

    }

});

// Swap Languages
swapBtn.addEventListener("click", () => {

    let temp = sourceLang.value;

    sourceLang.value = targetLang.value;

    targetLang.value = temp;

});

// Copy
copyBtn.addEventListener("click", () => {

    if (!outputText.value) {
        alert("Nothing to copy.");
        return;
    }

    navigator.clipboard.writeText(outputText.value);

    alert("Copied!");

});

// Clear
clearBtn.addEventListener("click", () => {

    inputText.value = "";
    outputText.value = "";
    count.textContent = "0 Characters";

});
const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.interimResults = false;

    recognition.continuous = false;

    voiceBtn.addEventListener("click", () => {
        voiceBtn.style.background = "#28a745";
voiceBtn.innerHTML = '<i class="fa-solid fa-microphone-lines"></i>';

        recognition.start();

    });

    recognition.onresult = (event) => {

        inputText.value = event.results[0][0].transcript;

        count.textContent = `${inputText.value.length} Characters`;
        voiceBtn.style.background = "#ff4d4d";
voiceBtn.innerHTML = '<i class="fa-solid fa-microphone"></i>';

    };

    recognition.onerror = (event) => {

        alert("Voice Recognition Error : " + event.error);

    };

} else {

    voiceBtn.disabled = true;

    voiceBtn.innerText = "Voice Not Supported";

}