const express = require('express')      // express is a function 
const path = require('path')
const hbs = require('hbs')
const geocode = require('./utils/geocode.js')
const forecast = require('./utils/forecast.js')

// const getPuzzle = require("../public/js/app.js");

// getPuzzle();



const app = express()


// set up paths for express config
const publicDirectoryPath = path.join(__dirname, '../public')
const viewPath = path.join(__dirname, '../templates/views')
const partialPath = path.join(__dirname, '../templates/partials')


// setup view for hbs
app.set('views', viewPath)
app.set('view engine', 'hbs')

//setup partial path for hbs
hbs.registerPartials(partialPath)

// setup static directory 
app.use(express.static(publicDirectoryPath))

app.get ('', (req,res)=>{
     res.render('index', {
        title: 'Weather',
        name: 'Ayan Sharma',
        location: req.query.address
    })
})


app.get('/weather',(req,res)=>{

    if(!req.query.address){
        return res.send({
            error:" please provide the address to fetch weather"
        })
    }
    // res.render('index', {
    //     title: 'Weather',
    //     name: 'Ayan Sharma',
    //     location: req.query.address
    // })

    geocode (req.query.address, (error, {latitude, longitude}={})=>{

   
        if(error){
            return console.log('Error1 ', error)
        }
        // console.log('Error2 ', error)
        // console.log('Data ' , data)
        forecast(latitude, longitude, (error, forecastData) => {

        if(error){
            console.log(error)
        }
        // console.log('Data Location ', forecastData.location.name, forecastData.location.country, forecastData.location.region)
        // console.log('Forecast Data' , forecastData)
         res.send({
        location:req.query.address ,
        temp: forecastData.current.temperature,

        })
        })
    }

    
)

   
})

app.get('/about' , (req,res)=>{
    res.render('about' , {
        title:"About ME",
        name:'Ayan Sharma'
    })
})

app.get('/product', (req,res)=>{
    console.log(req.query)
    res.send({
        product: [45.67,690]
    })
})

app.get('/help' , (req,res)=>{
    res.render('help' , {
        title: 'help oh welph',
        message: 'everybody is going up but i am going to hell',
        name:'Ayan Sharma',
    })
})

app.get('/help/*' ,(req,res)=>{
    res.render('error',{
        title: '404',
        message:'Help article not found',
        name:'Ayan Sharma'
    })
})




app.get('*' ,(req,res)=>{
    res.render('error' ,{
        title:'404',
        message:"Page not found",
        name:'Ayan Sharma'
    })
})


// app.get('', (req,res)=>{                         // req is an object containing information about
//     //res.send(HTTPParser(req))
//     res.send('Hello express')
// })


app.get('/weather', (req, res)=>{
    res.send({
        forecast: 'forecast',
        location: 'location'
    })
})

app.listen(3000, ()=>{
    console.log('Server is up on port 3000')
})

