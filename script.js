
const api="5c0b7a0348119665ee61349a1cfb4487";

/*let input=document.getElementById("text");
let btn=document.getElementById("button");
let content=document.getElementById("content");
let form =document.getElementById("searchform");
let countryList=document.getElementById("countryList");

const countries = [
"Afghanistan","Albania","Algeria","Andorra","Angola","Argentina",
"Armenia","Australia","Austria","Azerbaijan",
"Bahrain","Bangladesh","Belarus","Belgium","Belize","Benin","Bhutan",
"Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria",
"Cambodia","Cameroon","Canada","Chad","Chile","China","Colombia",
"Costa Rica","Croatia","Cuba","Cyprus","Czech Republic",
"Denmark","Dominican Republic",
"Ecuador","Egypt","El Salvador","Estonia","Ethiopia",
"Finland","France",
"Georgia","Germany","Ghana","Greece","Guatemala",
"Haiti","Honduras","Hungary",
"Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy",
"Jamaica","Japan","Jordan",
"Kazakhstan","Kenya","Kuwait","Kyrgyzstan",
"Laos","Latvia","Lebanon","Libya","Lithuania","Luxembourg",
"Malaysia","Maldives","Mali","Malta","Mexico","Mongolia","Morocco","Myanmar",
"Nepal","Netherlands","New Zealand","Nigeria","North Korea","Norway",
"Oman",
"Pakistan","Palestine","Panama","Paraguay","Peru","Philippines","Poland","Portugal",
"Qatar",
"Romania","Russia",
"Saudi Arabia","Singapore","South Africa","South Korea","Spain","Sri Lanka","Sudan","Sweden","Switzerland","Syria",
"Taiwan","Tajikistan","Thailand","Tunisia","Turkey","Turkmenistan",
"Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan",
"Venezuela","Vietnam",
"Yemen",
"Zambia","Zimbabwe"
];

countries.forEach(country=>{
    let option = document.createElement("option");
    option.value=country;
    countryList.appendChild(option);

});

async function getNews(search ="pakistan") {

try{  
       const url = `https://gnews.io/api/v4/search?q=${search}&lang=en&max=10&apikey=${api}`;

        let response= await fetch(url);
        let data=await response.json();

        console.log(data);

        

            if(!data.articles || data.articles.length===0){

            alert(`${search} country not found`);
            return;
        }

        

    displayNews(data.articles); // sari arguments dai ra hy nikal kr articles ky 
    }
    catch(error){
             alert("Something went wrong. Please check your internet connection.");
            console.log(error);
            
    }
}
        function displayNews(articles){
                content.innerHTML = "";

            articles.forEach(article =>{
               if(
                  !article.title || !article.description || !article.image || !article.url
                ){
                  return;
               }

               const card = document.createElement("div");

               card.className="card";

               card.innerHTML=`
               <img src="${article.image}" alt="the image">
               <div class="take">

               <h2>${article.title}</h2>
                     <p>${article.description}</p>
                     <a href='${article.url}' target="_blank" rel="noopener noreferrer">
                     Read More
                     </a>
                     </div>
                     `;

                     content.appendChild(card);
            });

            
        }

        form.addEventListener("submit",(e)=>{
            e.preventDefault();

        const search= input.value.trim();
         if(search===""){
             alert("please enter the country name");
             return;
         }
            getNews(search);

            input.value="";
        });
     
     
    
getNews();




// =======================
// GNews API Key
// =======================
const api = "YOUR_NEW_API_KEY";*/

// =======================
// Elements
// =======================
const input = document.getElementById("text");
const content = document.getElementById("content");
const form = document.getElementById("searchform");
const countryList = document.getElementById("countryList");

// =======================
// Countries
// =======================
const countries = [
"Afghanistan","Albania","Algeria","Andorra","Angola","Argentina",
"Armenia","Australia","Austria","Azerbaijan",
"Bahrain","Bangladesh","Belarus","Belgium","Belize","Benin","Bhutan",
"Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria",
"Cambodia","Cameroon","Canada","Chad","Chile","China","Colombia",
"Costa Rica","Croatia","Cuba","Cyprus","Czech Republic",
"Denmark","Dominican Republic",
"Ecuador","Egypt","El Salvador","Estonia","Ethiopia",
"Finland","France",
"Georgia","Germany","Ghana","Greece","Guatemala",
"Haiti","Honduras","Hungary",
"Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy",
"Jamaica","Japan","Jordan",
"Kazakhstan","Kenya","Kuwait","Kyrgyzstan",
"Laos","Latvia","Lebanon","Libya","Lithuania","Luxembourg",
"Malaysia","Maldives","Mali","Malta","Mexico","Mongolia","Morocco","Myanmar",
"Nepal","Netherlands","New Zealand","Nigeria","North Korea","Norway",
"Oman",
"Pakistan","Palestine","Panama","Paraguay","Peru","Philippines","Poland","Portugal",
"Qatar",
"Romania","Russia",
"Saudi Arabia","Singapore","South Africa","South Korea","Spain","Sri Lanka","Sudan","Sweden","Switzerland","Syria",
"Taiwan","Tajikistan","Thailand","Tunisia","Turkey","Turkmenistan",
"Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan",
"Venezuela","Vietnam",
"Yemen",
"Zambia","Zimbabwe"
];

// =======================
// Fill datalist
// =======================
countries.forEach(country => {
    const option = document.createElement("option");
    option.value = country;
    countryList.appendChild(option);
});

// =======================
// Fetch News
// =======================
async function getNews(search = "Pakistan") {

    content.innerHTML = "<h2>Loading...</h2>";

    try {

        const url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(search)}&lang=en&max=10&apikey=${api}`;

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if (!response.ok) {
            content.innerHTML = `<h2>${data.errors ? data.errors[0] : "Something went wrong!"}</h2>`;
            return;
        }

        if (!data.articles || data.articles.length === 0) {
            content.innerHTML = `<h2>No News Found for "${search}"</h2>`;
            return;
        }

        displayNews(data.articles);

    } catch (error) {

        console.log(error);

        content.innerHTML = "<h2>Unable to fetch news.</h2>";

    }
}

// =======================
// Display News
// =======================
function displayNews(articles) {

    content.innerHTML = "";

    articles.forEach(article => {

        if (
            !article.title ||
            !article.description ||
            !article.image ||
            !article.url
        ) {
            return;
        }

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${article.image}" alt="News Image">

            <div class="take">

                <h2>${article.title}</h2>

                <p>${article.description}</p>

                <a href="${article.url}" target="_blank" rel="noopener noreferrer">
                    Read More
                </a>

            </div>
        `;

        // Broken image => remove card
        const img = card.querySelector("img");

        img.onerror = function () {
            card.remove();
        };

        content.appendChild(card);

    });

}

// =======================
// Search
// =======================
form.addEventListener("submit", function (e) {

    e.preventDefault();

    const search = input.value.trim();

    if (search === "") {
        alert("Please enter a country name.");
        return;
    }

    getNews(search);

    input.value = "";

});

// =======================
// Default News
// =======================
getNews();