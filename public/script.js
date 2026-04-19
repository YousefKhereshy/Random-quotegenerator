async function fetchRandomQuote(){
    const quoteTextElm = document.getElementById("quote-text");
    const quoteAuthorElm = document.getElementById("quote-author");

    quoteTextElm.textContent = "loading...";
    quoteAuthorElm.textContent = "-";

    try{
        const response  = await fetch("/quote");
        if (!response.ok){
            throw new Error("failed to fetch quote");
        }
        const data = await response.json();
        quoteTextElm.textContent = `"${data.quote}"`;
        quoteAuthorElm.textContent = `-${data.author}`;
    }catch(error){
        quoteTextElm.textContent = "failed to load the quote";
        quoteAuthorElm.textContent = "-";

    }
}

document.getElementById("new-quote-btn").addEventListener("click", fetchRandomQuote);
document.addEventListener("DOMContentLoaded", fetchRandomQuote);