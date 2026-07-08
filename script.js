
const api="c3ccce5268064cd3949fe0a2adda4e5f";

let input=document.getElementById("text");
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
        const url=`https://newsapi.org/v2/everything?q=${search}&apiKey=${api}`;

        let response= await fetch(url);
        let data=await response.json();

        console.log(data);

        

            if(!data.articles || data.articles.length===0){

            alert(`${search} country not found`);
            return;
        }

        if(text===""){
            alert("please enter country name");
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
                  !article.title || !article.description || !article.urlToImage || !article.url
                ){
                  return;
               }

               const card = document.createElement("div");

               card.className="card";

               card.innerHTML=`
               <img src="${article.urlToImage}" alt="the image">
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

            Input.value="";
        });
     
     
    
getNews();