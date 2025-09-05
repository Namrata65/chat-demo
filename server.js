/*******************************************************************************************************************/
/******************************************** Load Modules Here ***************************************************/
import express from 'express';  // Express is used for creating the server and routing
import cors from 'cors';        // CORS for handling cross-origin requests
import fs from 'fs';            // File system module for reading and writing files
/******************************************** End of Module Definitions ********************************************/
/*******************************************************************************************************************/


/*******************************************************************************************************************/
/****************************************** Beginning of Code ******************************************************/
/*******************************************************************************************************************/


// Initialize an Express application
const app = express();
// Define the port for the server
const PORT = 4444;



// Enable CORS for allowing cross-origin requests
app.use(cors());
// Middleware to parse incoming JSON requests
app.use(express.json());



// To check and test by defining GET route, if that the server is running
app.get('/', (req, res) => {
  res.send('Hello, world!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


// Function to save messages into JSON file
const saveMessagesToJSON = (messages) => {
    fs.writeFileSync('messages.json', JSON.stringify(messages));
}


// Function to read messages from JSON file
const readAllMessageFromJSON = () => {
    try {
        return JSON.parse(fs.readFileSync('messages.json').toString());
    } catch (error) {
        return [];
    }
}


// Route to handle saving a new message
app.post(`/send-message`, (req, res) => {
    try {
        // Create a new message object using data from the request body
        const message = {
            user: req.body.user,
            text: req.body.text,
        }
        const messages = readAllMessageFromJSON(); // Read existing messages from the JSON file
        messages.push(message);                    // Add the new message to the array of messages
        saveMessagesToJSON(messages);              // Save the updated messages back to the JSON file

        // Send a success response
        return res.status(200).json({ message: 'Messages are saved successfully'});
    } catch (error) {
        // Send an error response if there is an issue
        return res.status(404).json({ message: 'Error in saving the message' });
    }
})



// Route to handle retrieving all messages
app.post(`/get-messages`, (req, res) => {
    try {
        // Read all messages from the JSON file
        const allMessages = readAllMessageFromJSON();
        // Send a success response with the list of messages
        return res.status(200).json({ message: 'All messages are successfully read', allMessages });
    } catch (error) {
        // Send an error response if there is an issue reading the file
        return res.status(500).json({ message: 'Error in reading the messages' });
    }
    
})


/*******************************************************************************************************************/
/******************************************** End of Note.js *******************************************************/
/*******************************************************************************************************************/
