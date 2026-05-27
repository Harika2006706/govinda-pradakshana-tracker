let completedRounds = 0;

let totalRounds = 0;

/* LOGIN */

function login(){

  let email =
  document.getElementById("email").value;

  if(email === ""){

    alert("Please enter email");

    return;
  }

  localStorage.setItem("userEmail", email);

  document.getElementById("loginPage")
  .style.display = "none";

  document.getElementById("mainApp")
  .style.display = "block";

  loadChants();
}

/* AUTO LOGIN */

window.onload = function(){

  let savedEmail =
  localStorage.getItem("userEmail");

  if(savedEmail){

    document.getElementById("loginPage")
    .style.display = "none";

    document.getElementById("mainApp")
    .style.display = "block";

    loadChants();
  }
}

/* TRACKER */

function startTracker(){

  totalRounds =
  parseInt(
    document.getElementById("roundInput").value
  );

  if(!totalRounds){

    alert("Enter valid number");

    return;
  }

  completedRounds = 0;

  document.getElementById("completed")
  .innerText = 0;

  document.getElementById("total")
  .innerText = totalRounds;

  document.getElementById("percentage")
  .innerText = "0%";

  document.getElementById("progressFill")
  .style.width = "0%";

  const tbody =
  document.querySelector("#trackerTable tbody");

  tbody.innerHTML = "";

  for(let i=1;i<=totalRounds;i++){

    let row = document.createElement("tr");

    row.innerHTML = `

      <td>${i}</td>

      <td
        id="status-${i}"
        class="pending-text"
      >
        Pending
      </td>

      <td>

        <button
          onclick="completeRound(
            ${i},
            this
          )"
        >
          Govinda 🙏
        </button>

      </td>
    `;

    tbody.appendChild(row);
  }
}

function completeRound(id,button){

  const status =
  document.getElementById(`status-${id}`);

  if(status.innerText === "Completed"){

    return;
  }

  status.innerText = "Completed";

  status.classList.remove("pending-text");

  status.classList.add("completed-text");

  button.disabled = true;

  button.innerText = "Done ✅";

  button.parentElement.parentElement
  .classList.add("completed-row");

  completedRounds++;

  document.getElementById("completed")
  .innerText = completedRounds;

  let percent =
  Math.floor(
    (completedRounds / totalRounds) * 100
  );

  document.getElementById("percentage")
  .innerText = percent + "%";

  document.getElementById("progressFill")
  .style.width = percent + "%";
}

/* MUSIC */

function playMusic(){

  document.getElementById("bgMusic")
  .play();
}

function pauseMusic(){

  document.getElementById("bgMusic")
  .pause();
}

/* CHANTS */

function saveChant(){

  let chant =
  document.getElementById("chantInput").value;

  if(chant.trim() === ""){

    alert("Enter chant");

    return;
  }

  let chants =
  JSON.parse(
    localStorage.getItem("chants")
  ) || [];

  chants.push(chant);

  localStorage.setItem(
    "chants",
    JSON.stringify(chants)
  );

  document.getElementById("chantInput")
  .value = "";

  loadChants();
}

function loadChants(){

  let chants =
  JSON.parse(
    localStorage.getItem("chants")
  ) || [];

  let chantList =
  document.getElementById("chantList");

  chantList.innerHTML = "";

  chants.forEach((chant,index)=>{

    chantList.innerHTML += `

      <div class="chant-card">

        <h3>
          Chant ${index + 1}
        </h3>

        <p>
          ${chant}
        </p>

        <button
          class="delete-btn"
          onclick="deleteChant(${index})"
        >
          Delete
        </button>

      </div>
    `;
  });
}

function deleteChant(index){

  let chants =
  JSON.parse(
    localStorage.getItem("chants")
  ) || [];

  chants.splice(index,1);

  localStorage.setItem(
    "chants",
    JSON.stringify(chants)
  );

  loadChants();
}

/* VOICE MODE */

function startVoice(){

  if(!('webkitSpeechRecognition' in window)){

    alert("Voice Recognition not supported");

    return;
  }

  const recognition =
  new webkitSpeechRecognition();

  recognition.lang = "en-IN";

  recognition.start();

  alert(
    "Say 'Govinda' after completing round"
  );

  recognition.onresult = function(event){

    const text =
    event.results[0][0].transcript
    .toLowerCase();

    if(text.includes("govinda")){

      let buttons =
      document.querySelectorAll("table button");

      for(let btn of buttons){

        if(!btn.disabled){

          btn.click();

          break;
        }
      }
    }
  };
}