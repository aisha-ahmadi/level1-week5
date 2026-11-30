const detailsButton = document.querySelector("#details-button");
const workshopMessage = document.querySelector("#workshop-message");

let detailsSelected = false;

function getWorkshopMessage(isDetailed) {
  if (isDetailed) {
    return "Bring a pencil and notebook. A parent or caregiver should stay nearby; no registration or materials are required.";
  } else {
    return "Saturday at 10 AM in the Sunny Room. All ages are welcome.";
  }
}

function handleDetailsClick() {
  detailsSelected = !detailsSelected;
  workshopMessage.textContent = getWorkshopMessage(detailsSelected);

  if (detailsSelected) {
    detailsButton.textContent = "Show event summary";
  } else {
    detailsButton.textContent = "Show preparation details";
  }
}

detailsButton.addEventListener("click", handleDetailsClick);
