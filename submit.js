function submitStory(event, form) {
  event.preventDefault();

  var button = form.querySelector('button[type="submit"]');
  var message = document.getElementById("submission-message");
  var data = {
    type: "submission",
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    topic: form.elements.topic.value,
    bio: form.elements.bio.value.trim(),
    pitch: form.elements.pitch.value.trim()
  };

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
    body: JSON.stringify(data)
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

  return false;
}
