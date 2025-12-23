const quotes = ["«Сила – не в бабках. Ведь бабки – уже старые.»(Д.Стэтхэм)",
"«Мы должны оставаться мыми, а они – оними.» (Д.Стэтхэм)",
"«Лучший способ предсказать будущее - увидеть сон» (Д.Стэтхэм)",
"«Делай, как надо. Как не надо, не делай.» (Д.Стэтхэм)", 
"Настоящий мужчина, как ковёр тёти Зины – с каждым годом лысеет (Д.Стэтхэм)",
"«Невозможно - это всего лишь громкое слово» (Д.Стэтхэм)",
"«Лучший способ предсказать будущее - увидеть сон» (Д.Стэтхэм)",
"«Сниму квартиру. Порядок на районе гарантирую.» (Д.Стэтхэм)",
"«Взял нож — режь, взял дошик — ешь.» (Д.Стэтхэм)"]


function quote(){
    quoteIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById('quoteText').innerHTML = quotes[quoteIndex];

    picIndex = Math.floor(Math.random() * ( picCount))

    let path = String(quoteIndex).length<2 ? "static/img/0" + quoteIndex + ".jpg": "static/img/" + quoteIndex + ".jpg"
    document.getElementById('quotePic').src = path;
    document.getElementById('quotePic').style = "height: 100px;";  
    

}
