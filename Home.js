
         function ShowSideBar(){
      const side = document.querySelector(".sidebar");
      side.style.display = "flex";
    }


    function hideSideBar() {
      const side = document.querySelector(".sidebar");
      side.style.display = "none";
    }

    function darkmode() {
 var ball = document.querySelectorAll('.ball');

    document.body.classList.toggle('darkMode');

    if (document.body.classList.contains("darkMode")) {
        ball[0].src = "https://img.icons8.com/?size=100&id=54382&format=png&color=FA5252"; 
        ball[1].src = "https://img.icons8.com/?size=100&id=54382&format=png&color=FA5252"; 

    } else {
        ball[0].src = "https://img.icons8.com/?size=100&id=GIywaBFJCJiI&format=png&color=FA5252";
        ball[1].src = "https://img.icons8.com/?size=100&id=GIywaBFJCJiI&format=png&color=FA5252";
    }
    }



// var aboutOffSet = document.getElementById("about").offsetTop;

// window.addEventListener("scroll", function () {
//   var scrollTop = window.scrollY;

//   if (scrollTop > aboutOffSet - 70) {
//     document.querySelector("nav").style.backgroundColor = "rgb(56,56,56)";
//   } else {
//     document.querySelector("nav").style.backgroundColor = "transparent";
//   }
// });



var tabs = document.querySelectorAll(".tab");
for (var i = 0 ; i < tabs.length ; i++) { 
    tabs[i].addEventListener("click", function () {
        for (var j = 0; j < tabs.length; j++) {
            tabs[j].classList.remove("active");
        }
        this.classList.add("active");
    });
}


var Menu = [
    { name: "Cappuccion", price: "$12", description: "a classic Italian coffee drink made with equal parts espresso, steamed milk, and milk foam." },
    { name: "Americano", price: "$15", description: "simple coffee drink made by diluting a shot (or more) of espresso with hot water." },
    { name: "Macchiato", price: "$20", description: "made by pulling a shot of rich espresso and then “staining” it with just a small amount of foamed milk (for an Espresso Macchiato) or steamed milk (for a Latte Macchiato)." },
    { name: "Mocha", price: "$20", description: "rich coffee-based drink that combines espresso, steamed milk, and chocolate (usually cocoa powder or chocolate syrup)." },
    { name: "Piccolo Latte", price: "$15", description: "small, concentrated coffee drink made with a single espresso shot and topped with warm, silky milk, usually served in a small glass." },
    { name: "Ristretto", price: "$10", description: "concentrated espresso shot made with the same amount of coffee grounds as a regular espresso but extracted with half the water." }
];

function showMenu(list) {
  var menu = document.getElementById("menu");
  menu.innerHTML = "";

  for (var i = 0; i < list.length; i++) {
    var item = list[i];

    var wordBox = document.createElement("div");
    wordBox.className = "sentence-box";
    wordBox.style.fontSize = "2rem";
    wordBox.style.marginBottom = "20px";

    var CoffeeName = document.createElement("div");
    CoffeeName.className = "MenuName";
    CoffeeName.textContent = item.name;

    var coffeePrice = document.createElement("div");
    coffeePrice.className = "  MenuPrice";
    coffeePrice.textContent = item.price;

    
    var description = document.createElement("div");
    description.className = " col-9 col-md-9 col-sm-9 MenuDesc";
    description.textContent = item.description;


    var content = document.createElement("div");
    content.className = "content col-8 col-md-8 col-sm-8";
    content.appendChild(CoffeeName);
    content.appendChild(coffeePrice);

    wordBox.appendChild(content);
    wordBox.appendChild(description);
    menu.appendChild(wordBox);
  }
}


document.getElementById("tab1").addEventListener("click", function () {
  showMenu([Menu[0]]);
});

document.getElementById("tab2").addEventListener("click", function () {
  showMenu([Menu[1]]);
});


document.getElementById("tab3").addEventListener("click", function () {
  showMenu([Menu[2]]);
});

document.getElementById("tab4").addEventListener("click", function () {
  showMenu([Menu[3]]);
});

document.getElementById("tab5").addEventListener("click", function () {
  showMenu([Menu[4]]);
});

document.getElementById("tab6").addEventListener("click", function () {
  showMenu([Menu[5]]);
});






var developers = document.querySelectorAll(".developer");
var dots = document.querySelectorAll(".dot");

var index = 0;

function showDevelopers(i) {
  for (var j = 0; j < developers.length; j++) {
    developers[j].classList.remove("active");
    dots[j].classList.remove("active");
  }

  developers[i].classList.add("active");
  dots[i].classList.add("active");
}


for (var k = 0; k < dots.length; k++) {
  dots[k].setAttribute("data-index", k);

  dots[k].addEventListener("click", function () {
    index = Number(this.getAttribute("data-index"));
    showDevelopers(index);
  });
}


setInterval(function () {
    if (index < developers.length - 1) { 
        index++;
    } else {
        index = 0;
    }
    showDevelopers(index);
}, 4000);



document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name");

  let message = document.getElementById("message");

  let valid = true;


  if (name.value.trim() === "") {
    document.getElementById("nameError").innerText = "Enter your name";
    valid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }



  if (message.value.trim() === "") {
    document.getElementById("messageError").innerText = "Message is required";
    valid = false;
  } else {
    document.getElementById("messageError").innerText = "";
  }

  if (valid) {

    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push({
      name: name.value.trim(),
      message: message.value.trim(),
    });
    localStorage.setItem("messages", JSON.stringify(messages));

    document.getElementById("contactForm").reset();

    document.getElementById("successMsg").innerText = "تم إرسال رسالتك بنجاح ✅";
  }
});






var username = document.getElementById("name").value;
var message = document.getElementById("message").value;

var opinion = document.getElementById("opinion");




opinion.innerHTML = "<p><strong>Name:</strong> " + username + "</p>" +
"<p><strong>Message:</strong> " + message + "</p>";
