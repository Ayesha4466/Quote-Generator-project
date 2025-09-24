let quote = document.querySelector("p");
let button = document.querySelector("button");

let quotations = ["practices makes a man perfect.",
   "Good things takes time.",
    "Hard work is key to success.",
    "Success comes to those who never quit.", 
     "Dream big, work hard, stay focused.",
       "Never give up on your goals.", 
        "Believe you can and you're halfway there.",
          "Difficult roads often lead to beautiful destinations.",
            "Stay positive, work hard, make it happen.",
              "If you can dream it, you can do it.",
];


const generateQuote = () =>{
 let randomIndex = Math.floor(Math.random() * 9);

quote.innerHTML = quotations[randomIndex];
};
button.addEventListener('click', generateQuote);
