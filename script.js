let people = [];

fetch("people.json")
  .then(response => response.json())
  .then(data => {
    people = data;
  });

const yearInput = document.getElementById("yearInput");
const results = document.getElementById("results");

yearInput.addEventListener("keypress", function(event){

  if(event.key === "Enter"){

    const year = Number(yearInput.value);

    showPeopleAlive(year);

  }

});

/*function showPeopleAlive(year){

  results.innerHTML = "";

  people.forEach(person => {

    if(year >= person.birth && year <= person.death){

      const age = year - person.birth;

      results.innerHTML += `
      
        <div class="person">
          <h2>${person.name}</h2>
          <p>Age: ${age}</p>
        </div>

      `;

    }

  });

}*/

/*function showPeopleAlive(year){

  results.innerHTML = "";

  people.forEach(person => {

    if(year >= person.birth && year <= person.death){

      const age = year - person.birth;

      results.innerHTML += `
      
        <div class="person">

          <img src="${person.image}" alt="${person.name}">

          <div class="person-info">
            <h2>${person.name}</h2>
            <p>Age: ${age}</p>
          </div>

        </div>

      `;

    }

  });

}*/

function showPeopleAlive(year){

  results.innerHTML = "";

  const alivePeople = people.filter(person =>
    year >= person.birth && (year <= person.death || person.death == null)
  );

  alivePeople.sort((a, b) => {

    const ageA = year - a.birth;
    const ageB = year - b.birth;

    return ageA - ageB;

  });

  alivePeople.forEach(person => {

    const age = year - person.birth;

    results.innerHTML += `
    
      <div class="person">

        <img src="${person.image}" alt="${person.name}">

        <div class="person-info">
          <h2>${person.name}</h2>
          <p>Age: ${age}</p>
        </div>

      </div>

    `;

  });

}