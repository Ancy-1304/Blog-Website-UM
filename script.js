function submitComment(postId) {
    const nameInput = document.getElementById(`name-${postId}`);
    const messageInput = document.getElementById(`message-${postId}`);
    const commentsDiv = document.getElementById(`comments-${postId}`);
  
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
  
    if (name && message) {
      const comment = document.createElement("p");
      comment.innerHTML = `<strong>${name}</strong>: ${message}`;
      commentsDiv.appendChild(comment);
      
      nameInput.value = "";
      messageInput.value = "";
    } else {
      alert("Please enter both name and comment.");
    }
  }
  