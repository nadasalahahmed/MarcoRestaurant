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



var recipes = document.querySelectorAll(".recipe");
var dots = document.querySelectorAll(".dot");
var index = 0;

function showRecipe(i) {
  for (var j = 0; j < recipes.length; j++) {
    recipes[j].classList.remove("active");
    dots[j].classList.remove("active");
  }

  recipes[i].classList.add("active");
  dots[i].classList.add("active");
}


for (var k = 0; k < dots.length; k++) {
  dots[k].setAttribute("data-index", k);

  dots[k].addEventListener("click", function () {
    index = Number(this.getAttribute("data-index"));
    showRecipe(index);
  });
}

setInterval(function () {
  if (index < recipes.length - 1) {
    index++;
  } else {
    index = 0;
  }
  showRecipe(index);
}, 4000);





var menuButtons = document.querySelectorAll(".MenuBtn");


var btnObserver = new IntersectionObserver(function (entries) {
  for (var i = 0; i < entries.length; i++) {
    var entry = entries[i];
    if (entry.isIntersecting) {
      entry.target.classList.add("Show");
    } else {
      entry.target.classList.remove("Show");
    }
  }
});


for (var j = 0; j < menuButtons.length; j++) {
  btnObserver.observe(menuButtons[j]);
}




var Burger = document.getElementById("Burger");
var BurgerBtn = document.getElementById("BurgerBtn");
var Pizza = document.getElementById("Pizza");
var PizzaBtn = document.getElementById("PizzaBtn");
var Soup = document.getElementById("Soup");
var SoupBtn = document.getElementById("SoupBtn");
var Chicken = document.getElementById("Chicken");
var ChickenBtn = document.getElementById("ChickenBtn");
var Seafood = document.getElementById("Seafood");
var SeafoodBtn = document.getElementById("SeafoodBtn");
var Meat = document.getElementById("Meat");
var MeatBtn = document.getElementById("MeatBtn");
var Salad = document.getElementById("Salad");
var SaladBtn = document.getElementById("SaladBtn");


BurgerBtn.addEventListener("click", function () {
  Pizza.classList.remove("active");
  Soup.classList.remove("active");
  Salad.classList.remove("active");
  Seafood.classList.remove("active");
  Chicken.classList.remove("active");
  Meat.classList.remove("active");

  Burger.classList.add("active");
});



PizzaBtn.addEventListener("click", function () {
  Burger.classList.remove("active");
  Soup.classList.remove("active");
  Salad.classList.remove("active");
  Seafood.classList.remove("active");
  Chicken.classList.remove("active");
  Meat.classList.remove("active");

  Pizza.classList.add("active");
});



SoupBtn.addEventListener("click", function () {
  Pizza.classList.remove("active");
  Burger.classList.remove("active");
  Salad.classList.remove("active");
  Seafood.classList.remove("active");
  Chicken.classList.remove("active");
  Meat.classList.remove("active");

  Soup.classList.add("active");
});



ChickenBtn.addEventListener("click", function () {
  Pizza.classList.remove("active");
  Soup.classList.remove("active");
  Salad.classList.remove("active");
  Seafood.classList.remove("active");
  Burger.classList.remove("active");
  Meat.classList.remove("active");

  Chicken.classList.add("active");
});



SeafoodBtn.addEventListener("click", function () {
  Pizza.classList.remove("active");
  Soup.classList.remove("active");
  Salad.classList.remove("active");
  Burger.classList.remove("active");
  Chicken.classList.remove("active");
  Meat.classList.remove("active");

  Seafood.classList.add("active");
});



MeatBtn.addEventListener("click", function () {
  Pizza.classList.remove("active");
  Soup.classList.remove("active");
  Salad.classList.remove("active");
  Seafood.classList.remove("active");
  Chicken.classList.remove("active");
  Burger.classList.remove("active");

  Meat.classList.add("active");
});




SaladBtn.addEventListener("click", function () {
  Pizza.classList.remove("active");
  Soup.classList.remove("active");
  Burger.classList.remove("active");
  Seafood.classList.remove("active");
  Chicken.classList.remove("active");
  Meat.classList.remove("active");

  Salad.classList.add("active");
});




var cart = document.getElementById("cart");
var addButtons = document.querySelectorAll(".AddBtn");
var cards = document.querySelectorAll(".BreakfastCard");


var observer = new IntersectionObserver(function (entries) {
  for (var i = 0; i < entries.length; i++) {
    var entry = entries[i];
    if (entry.isIntersecting) {
      entry.target.classList.add("Show");
    } else {
      entry.target.classList.remove("Show");
    }
  }
});
for (var j = 0; j < cards.length; j++) {
  observer.observe(cards[j]);
}



for (var i = 0; i < cards.length; i++) {
  cards[i].setAttribute("data-id", i);
}


for (var i = 0; i < addButtons.length; i++) {
  function attachAddToCart(button, index) {  
    button.addEventListener("click", function () {
      var card = cards[index]; 
      var cardId = card.getAttribute("data-id");

      if (this.textContent === "Add to cart") {
        this.textContent = "Added";
        card.classList.add("border");

        var food = card.querySelector(".food").textContent;
        var unitPrice = Number(card.querySelector(".pay").textContent.replace("$", ""));


        var cartItem = document.createElement("div");
        cartItem.className = "in-cart";
        cartItem.setAttribute("data-id", cardId);
        cartItem.setAttribute("data-unit", unitPrice);

        var nameSpan = document.createElement("span");
        nameSpan.className = "food-Name";
        nameSpan.textContent = food + " × 1";

        var priceSpan = document.createElement("span");
        priceSpan.className = "payment";
        priceSpan.textContent = "$" + unitPrice;

        var Btn = document.createElement("div");
        Btn.className = "Btn";

        var removeBtn = document.createElement("button");
        removeBtn.className = "RemoveBtn";
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", () => {
          cart.removeChild(cartItem);
          card.classList.remove("border");
          card.removeAttribute("data-qty");
          this.textContent = "Add to cart";
          updateTotal();
        });

        cartItem.appendChild(nameSpan);
        cartItem.appendChild(priceSpan);
        Btn.appendChild(removeBtn);
        cartItem.appendChild(Btn);
        cart.appendChild(cartItem);


        card.setAttribute("data-qty", "1");
        updateTotal();

      } else {
        var existing = cart.querySelector('[data-id="' + cardId + '"]');
        if (existing) {
          cart.removeChild(existing);
        }

        this.textContent = "Add to cart";
        card.classList.remove("border");
        card.removeAttribute("data-qty");

        updateTotal();
      }

    });
  };
}


for (var i = 0; i < addButtons.length; i++) {
  attachAddToCart(addButtons[i], i);
}



document.addEventListener("click", function (e) {
  if (!e.target.classList.contains("plus") && !e.target.classList.contains("minus")) return;

  var card = e.target.closest(".BreakfastCard");
  if (!card) return;

  var addBtn = card.querySelector(".AddBtn");
  if (addBtn.textContent !== "Added") return;

  var cardId = card.getAttribute("data-id");
  var cartItem = cart.querySelector('[data-id="' + cardId + '"]');
  if (!cartItem) return;

  var foodName = card.querySelector(".food").textContent;
  var unit = Number(card.querySelector(".pay").textContent.replace("$", ""));
  var qty = Number(card.getAttribute("data-qty"));

  if (e.target.classList.contains("plus")) {
    qty++;
    card.setAttribute("data-qty", String(qty));
  } else {
    if (qty > 1) {
      qty--;
      card.setAttribute("data-qty", String(qty));
    } else {
      cart.removeChild(cartItem);
      card.removeAttribute("data-qty");
      addBtn.textContent = "Add to cart";
      card.classList.remove("border");
      updateTotal();
      return;
    }
  }


  var nameSpan = cartItem.querySelector(".food-Name");
  var priceSpan = cartItem.querySelector(".payment");
  nameSpan.textContent = foodName + " × " + qty;
  priceSpan.textContent = "$" + (unit * qty);

  updateTotal();
});


function updateTotal() {
  var total = 0;
  var lines = cart.querySelectorAll(".payment");

  for (var i = 0; i < lines.length; i++) {
    var v = Number(lines[i].textContent.replace("$", ""));
    if (!isNaN(v)) {
      total += v;
  }

  document.getElementById("Total").textContent = "Total: $" + total;
}
}

