
let searchbtn = document.querySelector("#searchbtn");
let searchinput = document.querySelector("#searchinput");
let w = document.querySelector("#word");
let definition = document.querySelector("#definition");
const dictionary = (word) =>{
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'b32d4e997dmsh49510b6fce2b451p176833jsn67cdc428b78a',
		'x-rapidapi-host': 'dictionary-by-api-ninjas.p.rapidapi.com'
	}
};

fetch('https://dictionary-by-api-ninjas.p.rapidapi.com/v1/dictionary?word='+word, options)
    .then((response) => response.json())
    .then((response) =>{
        console.log(response);
        w.innerText = "Meaning of Your Word is: " + response.word;
        definition.innerHTML = response.definition.replace("2.","<br>2.").replace("3.","<br>3.").replace("4.","<br>4.");

     })
    .catch(err => console.error(err));
}



searchbtn.addEventListener("click", (e)=>{
    e.preventDefault();
    dictionary(searchinput.value);
});