function submitStory(event, form) {
  event.preventDefault();

  var button = form.querySelector('button[type="submit"]');
  var message = document.getElementById("submission-message");
  var fileInput = form.elements.attachment;
  var file = fileInput && fileInput.files ? fileInput.files[0] : null;
  var allowed = /\\.(pdf|doc|docx|odt|rtf|txt)$/i;
  var maxSize = 10 * 1024 * 1024;

  if (file && !allowed.test(file.name)) {
    message.textContent = "Please attach a PDF, DOC, DOCX, ODT, RTF or TXT file.";
    message.style.display = "block";
    return false;
  }

  if (file && file.size > maxSize) {
    message.textContent = "Your file is too large. The maximum size is 10 MB.";
    message.style.display = "block";
    return false;
  }

  var data = {
    type: "submission",
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    topic: form.elements.topic.value,
    bio: form.elements.bio.value.trim(),
    pitch: form.elements.pitch.value.trim()
  };

  function send(dataToSend) {
    if (button) {
      button.disabled = true;
      button.textContent = "Sending...";
    }
    if (message) {
      message.textContent = "Sending your submission...";
      message.style.display = "block";
    }

    fetch("https://script.google.com/macros/s/AKfycbwSlNTSC2c1EM5B4yq7FhyDA5wM02H26aMuGpYX0CtcyJXUHe_sKF5Fya_u4Hvmg5NJrQ/exec", {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(dataToSend)
    }).then(function () {
      form.reset();
      if (message) {
        message.textContent = "Thank you. Your submission has been sent to the Unspoken editorial team.";
        message.style.display = "block";
      }
      if (button) {
        button.disabled = false;
        button.textContent = "Submit your work";
      }
    }).catch(function () {
      if (message) {
        message.textContent = "Something went wrong. Please try again or email unspoken.magazine@outlook.com.";
        message.style.display = "block";
      }
      if (button) {
        button.disabled = false;
        button.textContent = "Submit your work";
      }
    });
  }

  if (file) {
    var reader = new FileReader();
    reader.onload = function () {
      data.fileName = file.name;
      data.fileMimeType = file.type || "application/octet-stream";
      data.fileData = String(reader.result).split(",")[1];
      send(data);
    };
    reader.onerror = function () {
      if (message) {
        message.textContent = "We couldn't read that file. Please try again.";
        message.style.display = "block";
      }
    };
    reader.readAsDataURL(file);
  } else {
    send(data);
  }

  return false;
}
