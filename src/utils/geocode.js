
const request = require ('postman-request')


const geocode = (address, callback)=>{
    const url = `https://geocode.maps.co/search?q=`+ encodeURIComponent(address)+`&api_key=689471c956689319734726ady7cad67&format=json`

    request({url}, (error,{body}={})=>{
        const data = JSON.parse(body)
        if(error){
            callback('Unable to connect to the geocode server', undefined)
        }else if(data.length===0){
            callback('Unable to find location. Try another location')
        }else{
            const loc = {
                latitude: data[0].lat,
                longitude: data[0].lon
            }
            callback(undefined, loc)
        }
    })
}

module.exports = geocode