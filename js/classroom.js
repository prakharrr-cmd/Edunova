function joinRoom(roomName){

localStorage.setItem(
"currentRoom",
roomName
);

alert(
"Joined " + roomName
);

}

const sendBtn =
document.getElementById("sendBtn");

const chatBox =
document.getElementById("chatBox");

sendBtn.addEventListener("click",()=>{

const input =
document.getElementById("messageInput");

if(input.value.trim()==="") return;

const div =
document.createElement("div");

div.innerHTML =
"<p><strong>You:</strong> " +
input.value +
"</p>";

chatBox.appendChild(div);

input.value="";

chatBox.scrollTop =
chatBox.scrollHeight;

});