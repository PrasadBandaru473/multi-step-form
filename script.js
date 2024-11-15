const nextStep = document.querySelector(".next-step");
const goBack = document.querySelector(".go-back");
const steps = document.querySelectorAll(".step-box");
const sectionHeading = document.querySelector(".section-heading-div");
const navigation = document.querySelector(".navigation");
const changePlan = document.querySelector(".change-plan-button");
const stepMenu = document.querySelectorAll(".step-menu");
const planBoxes = document.querySelector(".plans-div");
const planChange = document.querySelector(".plan-change");
const headingsArray = [
  "Personal info",
  "Select your plan",
  "Pick add-ons",
  "Finishing up",
];
const headingsInfoArray = [
  "Please provide your name, email address, and phone number.",
  "You have the option of monthly or yearly billing. ",
  "Add-ons help enhance your gaming experience.",
  "Double-check everything looks OK before confirming.",
];
const headingName = document.querySelector(".section-heading");
const headingInfo = document.querySelector(".section-info");
let currentActivePlan = document.querySelector(".arcade-div");
let currentPlanPeriod = "monthly";
let addOnBoxes = document.querySelector(".add-on-div");
let monthlyPrices = ["+$9/mo", "+$12/mo", "+$15/mo"];
let yearlyPrices = ["+$90/yr", "+$120/yr", "+$150/yr"];
let monthlyAddOnPrices = ["+$1/mo", "+$2/mo", "+$3/mo"];
let yearlyAddOnPrices = ["+$10/yr", "+$20/yr", "+$20/yr"];
let currentStep = 0;
updatedCheckoutDetails();

planChange.addEventListener("click", () => {
  handlePlanChange();
  updatedCheckoutDetails();
});

nextStep.addEventListener("click", () => {
  if (currentStep === 0 && !isInputValid()) {
    return;
  } else {
    handleNextStep();
    handleLastStep();
  }
});

goBack.addEventListener("click", () => {
  handleGoBack();
  goBackVisibility();
  handleLastStep();
});

changePlan.addEventListener("click", () => {
  stepMenu[currentStep].classList.remove("active-circle");
  steps[currentStep].classList.add("hide");
  currentStep = 0;
  handleNextStep();
  handleLastStep();
});

planBoxes.addEventListener("click", (e) => {
  currentActivePlan.classList.remove("active");
  e.target.classList.add("active");
  currentActivePlan = e.target;
  updatedCheckoutDetails();
});

addOnBoxes.addEventListener("click", (e) => {
  if (e.target === addOnBoxes) return;
  handleaddOns(e);
  updatedCheckoutDetails();
});

function handleaddOns(e) {
  const checkBox = e.target.childNodes[1].childNodes[1];
  if (!checkBox.checked) {
    e.target.classList.add("active");
    checkBox.checked = !checkBox.checked;
  } else {
    e.target.classList.remove("active");
    checkBox.checked = !checkBox.checked;
  }
}

function goBackVisibility() {
  if (currentStep === 0) {
    goBack.style.visibility = "hidden";
  } else {
    goBack.style.visibility = "visible";
  }
}

function thankYouPage() {
  steps[currentStep].classList.add("hide");
  sectionHeading.classList.add("hide");
  steps[currentStep + 1].classList.remove("hide");
  navigation.classList.add("hide");
}

function handleNextStep() {
  if (currentStep === 3) {
    thankYouPage();
  } else {
    stepMenu[currentStep].classList.remove("active-circle");
    steps[currentStep].classList.add("hide");
    currentStep = (currentStep + 1) % 5;
    steps[currentStep].classList.remove("hide");
    stepMenu[currentStep].classList.add("active-circle");
    headingName.innerText = headingsArray[currentStep];
    headingInfo.innerText = headingsInfoArray[currentStep];
    goBackVisibility();
  }
}

function handleGoBack() {
  stepMenu[currentStep].classList.remove("active-circle");
  steps[currentStep].classList.add("hide");
  currentStep = (currentStep + 4 - 1) % 4;
  stepMenu[currentStep].classList.add("active-circle");
  steps[currentStep].classList.remove("hide");
  headingName.innerText = headingsArray[currentStep];
  headingInfo.innerText = headingsInfoArray[currentStep];
}

function handleLastStep() {
  if (currentStep === 3) {
    nextStep.classList.add("confirm");
    nextStep.textContent = "Confirm";
  } else {
    nextStep.classList.remove("confirm");
    nextStep.textContent = "Next Step";
  }
}

function isInputValid() {
  let nameInput = document.querySelector(".name");
  let emailInput = document.querySelector(".email");
  let phoneNumberInput = document.querySelector(".number");
  let nameError = document.querySelector(".name-error");
  let emailError = document.querySelector(".email-error");
  let numberError = document.querySelector(".number-error");
  let nameValue = nameInput.value;
  let emailValue = emailInput.value;
  let phoneNumberValue = phoneNumberInput.value;
  let validName = isName(nameValue);
  let validEmail = isEmail(emailValue);
  let validNumber = isPhoneNumber(phoneNumberValue);
  if (!validName) {
    addError(nameError, nameInput);
  } else {
    removeError(nameError, nameInput);
  }
  if (!validEmail) {
    addError(emailError, emailInput);
  } else {
    removeError(emailError, emailInput);
  }
  if (!validNumber) {
    addError(numberError, phoneNumberInput);
  } else {
    removeError(numberError, phoneNumberInput);
  }

  
  return validEmail && validName && validNumber;
}
function removeError(error,input) {
  error.classList.add("hide");
  input.classList.remove("error-border");
}

function addError(error,input) {
  error.classList.remove("hide");
  input.classList.add("error-border");
}

function isName(value) {
  return value !== "" && value.length > 4 && isNaN(value);
}

function isEmail(value) {
  const emailRegex = "^[^@]+@[^@]+.[^@]+$";
  return value !== "" && value.match(emailRegex);
}

function isPhoneNumber(value) {
  const phoneNumberPattern =
    /^\+?1?\s*(\(?\d{3}\)?)\s*-?\s*(\d{3})\s*-?\s*(\d{4})$/;

  return value !== "" && value.match(phoneNumberPattern);
}

function updatedCheckoutDetails() {
  placeSelectedPlan();
  placeAddOns();
  calculateTotalPrice();
}

function placeSelectedPlan() {
  let selectedPlan = document.querySelector(".selected-plan");
  let selectedPlanDetails = document.querySelector(".selected-plan-details");
  let selectedPlanName =
    currentActivePlan.childNodes[3].childNodes[1].cloneNode(true);
  let selectedPlanPrice =
    currentActivePlan.childNodes[3].childNodes[3].cloneNode(true);
  let changePlan = document.querySelector(".change-plan-button");

  if (selectedPlanDetails.firstChild !== changePlan) {
    selectedPlanDetails.firstChild.remove();
  }
  if (selectedPlan.lastChild !== selectedPlanDetails) {
    selectedPlan.lastChild.remove();
  }
  selectedPlanDetails.insertBefore(
    selectedPlanName,
    selectedPlanDetails.firstChild
  );
  selectedPlanDetails.parentElement.appendChild(selectedPlanPrice);
  selectedPlanPrice.classList.add("selected-plan-price");
}

function placeAddOns() {
  let selectedAddOnBox = document.querySelector(".selected-add-on-box");
  while (selectedAddOnBox.firstChild) {
    selectedAddOnBox.removeChild(selectedAddOnBox.firstChild);
  }

  let detailsBoxesInput = document.querySelectorAll(".details-box input");
  detailsBoxesInput.forEach((box) => {
    if (box.checked) {
      let addOnName = box.parentElement.children[1].children[0].cloneNode(true);
      addOnName.classList.add("selected-add-on-name");
      let addOnPrice =
        box.parentElement.parentElement.children[1].cloneNode(true);
      addOnPrice.classList.add("selected-add-on-price");
      let selectedAddOn = document.createElement("div");
      selectedAddOn.classList.add("selected-add-on");
      selectedAddOn.classList.add(".selected-add-on");
      selectedAddOn.appendChild(addOnName);
      selectedAddOn.appendChild(addOnPrice);
      selectedAddOnBox.appendChild(selectedAddOn);
    }
  });
}

function calculateTotalPrice() {
  let planCost = getNumber(
    document.querySelector(".selected-plan-price").innerText
  );
  let addOnsCost = 0;
  const addOnsPrices = document.querySelectorAll(".selected-add-on-price");
  addOnsPrices.forEach((addOn) => {
    addOnsCost += getNumber(addOn.innerText);
  });
  const totalPriceDiv = document.querySelector(".total-price");
  const totalName = document.querySelector(".total-name");
  let priceExtension = "/mo";
  if (currentPlanPeriod === "monthly") {
    totalName.innerText = "Total(per month)";
    priceExtension = "/mo";
  } else {
    totalName.innerText = "Total(per year)";
    priceExtension = "/yr";
  }
  totalPriceDiv.innerText = `+$${planCost + addOnsCost}${priceExtension}`;
}

function getNumber(value) {
  let valueArray = value.split("");
  return valueArray
    .filter((char) => !isNaN(char))
    .reduce((acc, val) => {
      return acc * 10 + Number(val);
    }, 0);
}

function handlePlanChange() {
  let offer = document.querySelectorAll(".offer");
  let monthly = document.querySelector(".monthly");
  let yearly = document.querySelector(".yearly");
  if (currentPlanPeriod === "monthly") {
    changeButtonPosition("flex-end");
    changePrices(yearlyPrices, yearlyAddOnPrices);
    changePeriod("yearly");
    changeColor(monthly, yearly);
    offer.forEach((box) => {
      box.classList.remove("hide");
    });
  } else {
    changeButtonPosition("flex-start");
    changePrices(monthlyPrices, monthlyAddOnPrices);
    changePeriod("monthly");
    changeColor(yearly, monthly);
    offer.forEach((box) => {
      box.classList.add("hide");
    });
  }
}

function changeColor(element1, element2) {
  element1.style.color = "hsl(231, 11%, 63%)";
  element2.style.color = "hsl(213, 96%, 18%)";
}

function changeButtonPosition(position) {
  planChange.style.justifyContent = position;
}

function changePeriod(period) {
  currentPlanPeriod = period;
}

function changePrices(currPlan, currAddOn) {
  let planPrices = document.querySelectorAll(".plan-price");
  let addOnPrices = document.querySelectorAll(".add-on-price");
  planPrices.forEach((plan, index) => {
    plan.innerText = currPlan[index];
  });
  addOnPrices.forEach((addOn, index) => {
    addOn.innerText = currAddOn[index];
  });
}
