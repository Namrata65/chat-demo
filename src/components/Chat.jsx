/******************************************************************************************************************/
/******************************************** Load Modules Here ***************************************************/
import React, { useEffect, useState } from "react"; // Import React and necessary hooks
import Message from "./Message"; // Import the Message component for displaying individual messages
import axios from "axios"; // Import Axios for making HTTP requests
/******************************************** End of Module Definitions ********************************************/
/*******************************************************************************************************************/


/*******************************************************************************************************************/
/****************************************** Beginning of Code ******************************************************/
/*******************************************************************************************************************/

const Chat = () => {
  // Create an Axios instance with the base URL for the API
  const api = axios.create({
    baseURL: "http://localhost:4444/",
  });


  // States to store the list of messages, current input message from the user and selected user
  const [messages, setMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [selectedUser, setSelectedUser] = useState("Elon");


  // Function to handle sending a new message
  const handleSendMessage = () => {
    // Check if the input message is not empty
    if (currentMessage.trim()) {
      // Create a new message object with the selected user and the current message text
      const newMessage = {
        user: selectedUser,
        text: currentMessage,
      };

      // Add the new message to the list of messages and clear the input field
      setMessages([...messages, newMessage]);
      setCurrentMessage("");
      // Call the sendMessage function to save the message to the backend
      sendMessage(newMessage);
    }
  };


  // Function to send a message to the backend
  const sendMessage = (message) => {
    return api
      .post(`send-message`, message)   // POST request to save the new message
      .then((response) => {
        console.log("response", response.data);
      })
      .catch((error) => {
        console.log("Error", error);
      });
  };


  // Function to fetch all messages from the backend
  const getAllMessages = () => {
    return api
      .post(`get-messages`)   // POST request to retrieve all messages
      .then((response) => {
        // Update the state with the fetched messages or an empty array if no messages are found
        setMessages(response.data.allMessages || []);
      })
      .catch((error) => {
        console.error("Error fetching messages:", error);
      });
  };


  // useEffect hook to fetch all messages when the component mounts
  useEffect(() => {
    getAllMessages();
  }, []);

  return (
    <div>
      <h1>Namrata's Box</h1>
      <p>Select Elon or Mark</p> {/* Instruction to select a user */}
      <div className="chat">
        <div className="user-selection">
          <button
            onClick={() => setSelectedUser("Elon")}  // Set selectedUser to "Elon" when clicked
            className={selectedUser === "Elon" ? "active" : ""}  // Add "active" class if "Elon" is selected
          >
            Elon
          </button>
          <button
            onClick={() => setSelectedUser("Mark")}  // Set selectedUser to "Mark" when clicked
            className={selectedUser === "Mark" ? "active" : ""}  // Add "active" class if "Mark" is selected
          >
            Mark
          </button>
        </div>


        {/* Display the list of messages */}
        <div className="messages-list">
          {messages.map((message, index) => (
            <Message key={index} message={message} />
          ))}
        </div>


        {/* Input field for typing a new message and a button to send it */}
        <div className="message-input">
          <input
            type="text"
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)} // Update state when the user types
            placeholder="Type your message..."
          />
          <button onClick={handleSendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
// Export the Chat component for use in application

/*******************************************************************************************************************/
/******************************************** End of Chat.jsx ******************************************************/
/*******************************************************************************************************************/
