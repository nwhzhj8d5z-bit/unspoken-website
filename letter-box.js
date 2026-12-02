/* Christmas Letter Box — private scheduled letters */
(function () {
  var form = document.getElementById("letterbox-form");
  if (!form) return;
  var dateInput = form.elements.deliveryDate;
  var emailInput = form.elements.email;
  var letterInput = form.elements.letter;
  var count = document.getElementById("letter-count");
  var status = document.getElementById("letterbox-status");
  var button = form.querySelector('button[type="submit"]');
  var endpoint = "https://script.google.com/macros/s/AKfycbwSlNTSC2c1EM5B4yq7FhyDA5wM02H26aMuGpYX0CtcyJXUHe_sKF5Fya_u4Hvmg5NJrQ/exec";
  var timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

  function localTomorrow() {
    var now = new Date();
    now.setDate(now.getDate() + 1);
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }
  dateInput.min = localTomorrow();

  letterInput.addEventListener("input", function () {
    count.textContent = letterInput.value.length.toLocaleString();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var letter = letterInput.value.trim();
    var email = emailInput.value.trim();
    var deliveryDate = dateInput.value;
    if (letter.length < 20) {
      status.textContent = "Give your letter a little more room. It needs at least 20 characters.";
      status.className = "letterbox-status is-error";
      return;
    }
    if (!deliveryDate || deliveryDate < localTomorrow()) {
      status.textContent = "Please choose a date at least one day in the future.";
      status.className = "letterbox-status is-error";
      return;
    }
    button.disabled = true;
    button.querySelector("span").textContent = "Sealing your letter…";
    status.textContent = "Sending your letter into the future.";
    status.className = "letterbox-status";

    var payload = {
      type: "letterbox",
      email: email,
      deliveryDate: deliveryDate,
      timezone: timezone,
      letter: letter
    };

    fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(payload)
    }).then(function () {
      form.reset();
      dateInput.min = localTomorrow();
      count.textContent = "0";
      status.textContent = "Your request has been sent. Please check your inbox for the confirmation email before considering your letter scheduled.";
      status.className = "letterbox-status is-success";
      button.disabled = false;
      button.querySelector("span").textContent = "Seal my letter";
    }).catch(function () {
      status.textContent = "We couldn't send your letter. Please check your connection and try again.";
      status.className = "letterbox-status is-error";
      button.disabled = false;
      button.querySelector("span").textContent = "Seal my letter";
    });
  });
})();