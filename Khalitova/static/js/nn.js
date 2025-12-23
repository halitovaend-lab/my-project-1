const API_KEY = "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"
const MODEL = "xiaomi/mimo-v2-flash:free"

let messages = []

async function sendRequest() {
    let text = document.getElementById("userInput").value

    if (text == "") {
        alert("Введите текст")
        return
    }
    messages.push({
        role: "user",
        content: text
    });

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${API_KEY}`,
            "HTTP-Referer": "http://localhost:3000",
            "X-Title": "Xiaomi",
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model: MODEL,
            messages: messages
        })
    })

    const result = await response.json()

    const answer = result.choices[0].message.content


    messages.push({
        role: "assistant",
        content: answer
    });

    const output = document.getElementById("output");
    if (output) {
        output.innerHTML += `<div><b>AI:</b> ${answer}</div>`;
    }

   
}
