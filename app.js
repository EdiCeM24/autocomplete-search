const inputEl = document.getElementById("autocomplete-input");

inputEl.addEventListener("input", onInputChange);

getCountryData();
let countryNames = [];

async function getCountryData(params) {
    const countryRes = await fetch("https://restcountries.eu/rest/v2/all");
    const data = await countryRes.json();
    //console.log(data);
    countryNames = data.map((item) => {
        return item.names;
    });
    //console.log(names);
}

function onInputChange() {
    removeAutocompleteDropdown();

    const valueInput = inputEl.value.toLowerCase();

    if (valueInput.length == 0) return;

    const filteredNames = [];

    countryNames.forEach((country) => {
        if(country.substr(0, valueInput.length).toLowerCase() == value)
            filteredNames.push(country);
    });

    createAutocompleteDropdown(filteredNames);
}

function createAutocompleteDropdown(list) {
    const listEl = document.createElement("ul");
    listEl.className = "autocomplete-list";
    listEl.id = "autocomplete-list";

    list.forEach((country) => {
        const listItems = document.createElement("li");

        const countryButton = document.createElement("button");
        countryButton.innerHTML = country;
        countryButton.addEventListener("click", onCountryButtonClick);
        listItems.appendChild(countryButton);

        listEl.appendChild(listItems);
    });

    document.getElementById("autocomplete-wrapper").appendChild(listEl);
}

function removeAutocompleteDropdown() {
    const listEl = document.getElementById("autocomplete-list");
    if(listEl) listEl.remove();
}

function onCountryButtonClick(e) {
    e.preventDefault();
    const buttonEl = e.target;
    inputEl.value = buttonEl.innerHTML;

    removeAutocompleteDropdown();
}