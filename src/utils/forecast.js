
const request = require('postman-request')


const forecast = (lat, lon, callback)=>{
    const url = 'https://api.weatherstack.com/current?access_key=052c9634ccb63fe7874339304e83a675&query='+encodeURIComponent(lat)+','+encodeURIComponent(lon)

    request({url, json:true}, (error,{body}={})=>{
        if(error){
            callback('Unable to connect to the server', undefined)
        }else if (body.error){
            callback('Unable to fetch location', undefined)
        }else{
            callback(undefined, body )
        }
    })
}

module.exports = forecast