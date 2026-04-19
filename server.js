// Import required modules
const express = require('express') // Web framework for building the server
const app = express() // Create Express application instance
const port = 3000 // Define port number for the server
const path = require('path'); // Module for handling file paths


// Array of motivational quotes with authors
const quotes = [
  {quote:'I cannot teach anybody anything; I can only make them think.',author:'socrates'},
  {quote:'Tell me and I forget. Teach me and I remember. Involve me and I learn.',author:'Benjamin Franklin'},
  {quote:'A leader is best when people barely know he exists. When his work is done, his aim fulfilled, they will say: we did it ourselves.',author:'Lao Tzu'},
  {quote:'The only way to do great work is to love what you do.',author:'Steve Jobs'},
  {quote:'Innovation distinguishes between a leader and a follower.',author:'Steve Jobs'},
  {quote:'Your time is limited, don\'t waste it living someone else\'s life.',author:'Steve Jobs'},
  {quote:'Stay hungry, stay foolish.',author:'Steve Jobs'},
  {quote:'The future belongs to those who believe in the beauty of their dreams.',author:'Eleanor Roosevelt'},
] // End of quotes array

// Function to select and return a random quote from the quotes array
function getRandomQuote(){
  // Generate a random index within the quotes array length
  const randomIndex = Math.floor(Math.random() * quotes.length);
  // Return the quote at the random index
  return quotes[randomIndex];
}

// Serve static files (HTML, CSS, JS) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Define GET route to retrieve a random quote
app.get('/quote' , (req, res)=>{
  try{
    // Get a random quote from the quotes array
    const randomQuote = getRandomQuote();
    // Send the quote as JSON response
    res.json(randomQuote);
    }catch(error){
      // Handle errors with a 500 status code
      res.status(500).json({error:'failed to fetch quote'});
    }
});

// Start the server and listen on the specified port
app.listen(port, ()=>{
  // Log message when server starts successfully
  console.log(`server is running on port ${port}`);
});