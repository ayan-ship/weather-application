console.log('Client side javascript file is loaded');


console.log('Client side javascript file is loaded');

fetch('https://puzzle.mead.io/puzzle').then((response)=>{
    response.json().then((data)=>{
        console.log(data)
    })
})

// WE SHOPULD NOT FETCH THE DATA FROM THE THIRD PARTY SOURCES DIRECTLY ON THE CLIENT SERVER AS IT EXPOSES OUR API KEY AND MANY 
//APIS DONT ALLOW THE DOMAIN(BROWSER) TO FETCH DATA DIRECTLY

// fetch('https://geocode.maps.co/search?q='+encodeURIComponent('!')+'&api_key=689471c956689319734726ady7cad67&format=json').then((response)=>{
    
//     response.json().then((data)=>{
//         if(data.length==0){
//             return console.log("ERROR" ,'cant find location try another')
//         }
//         fetch('https://api.weatherstack.com/current?access_key=052c9634ccb63fe7874339304e83a675&query='+encodeURIComponent(data[0].lat)+','+encodeURIComponent(data[0].lon)).then((response)=>{
            
//             response.json().then((data)=>{
//                 console.log(data)
//             })
//         })
//     })
// })

// getPuzzle();

// module.exports = getPuzzle;



const weatherForm = document.querySelector('form')
const search = document.querySelector('input')
const messageOne = document.querySelector('#message-1')
const messageTwo = document.querySelector('#message-2')

weatherForm.addEventListener('submit', (e)=>{
    e.preventDefault()

    const location = search.value

    console.log(location)

    messageOne.textContent = "Loading..."
    // messageTwo.textContent=''

    fetch('http://localhost:3000/weather?address='+encodeURIComponent(location)).then((response)=>{
        response.json().then((data)=>{
            if(data.lenght===0){

                messageTwo.textContent="error: unable to fetch location. try another one"
                return console.log("error: unable to fetch location. try another one")
            }

            messageTwo.textContent = data.location +" and the temp is "+ data.temp
            messageOne.textContent = ''
            console.log(data)
            
        })
    })
})




