document.getElementById("input").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        send();
    }
});
async function send() {
    const input = document.getElementById("input")
    const chat = document.getElementById("chat")
    const question = input.value;
    input.value = "";
    chat.innerHTML += "<p>you: " + question + "</p>";
    const response = await fetch("http://localhost:11434/api/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "qwen2.5:0.5b",
            messages: [{ role: "user", content: question }],
            stream: false
        })
    });
    const data = await response.json();
    chat.innerHTML += "<p>bot: " + data.message.content + "</p>";
}