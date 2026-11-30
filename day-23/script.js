const detailsButton = document.querySelector("#details-button");
const activityMessage = document.querySelector("#activity-message");

let showDetails = false;

function getActivityMessage(isDetailed) {
  if (isDetailed) {
    return "The club meets for 30 minutes. Check with an adult, bring water, and wash cups after the pretend taste test.";
  } else {
    return "Meet at 3 PM. Bring a cup and a notebook.";
  }
}

function handleDetailsClick() {
  showDetails = !showDetails;
  activityMessage.textContent = getActivityMessage(showDetails);

  if (showDetails) {
    detailsButton.textContent = "Show meeting summary";
  } else {
    detailsButton.textContent = "Show meeting details";
  }
}

detailsButton.addEventListener("click", handleDetailsClick);
