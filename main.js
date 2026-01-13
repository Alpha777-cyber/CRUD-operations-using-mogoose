const express = require('express')
const app = express()
const Joi =  require('joi')

app.use(express.json())

const movies = [
    {name:'Outer Banks',type: 'Drama'},
    {name:'G20',type:'Action'}
]

app.get('/',(req,res)=>{
    res.send('hello, add the movies to the URL to view the movies')
})

app.get('/movies',(req,res)=>{
    res.send(movies)
})

app.get ('/movies/:name',(req,res)=>{
    const movie  = movies.find(c => c.name === req.params.name);
    if(!movie) return res.status(404).send('Movie with the given name is not found.')
})

app.post('/movies',(req,res)=>{


    const schema = Joi.Object({
        name: Joi.string().min(2).required(),
        type: Joi.string().min(4).required
    });
    const {error} = schema.validate(req.body)
    if (error) return res.status(400).send(error.details[0].message);

    const movie = {
        name: req.body.name,
        type :req.body.type
    };
    movies.push(movie);

    res.send(movie)
})

app.put('/movies/:name',(req,res)=>{
    const Update = movies.find(movie => movie.name === req.params.name );
    if(!Update) return res.status(404).send('Movie with the above name is  not found.') 

    const schema = Joi.object({
        name : Joi.string().min(3).required(),
        type : Joi.string().min(4).required()    
    });
    const {error} = schema.validate(req.body);
    if(error) return res.status(400).send(error.details[0].message);

    Update.name = req.body.name
    Update.type = req.body.type

    res.status(200).send(Update)

})

app.delete('/movies/:name',()=>{
    const Delete = movies.find(movie => movie.name === req.params.name);
    if(!Delete) return res.status(404).send("Movie with the given name can't be found");


    const schema = Joi.object({
        name : Joi.string().min(3).required(),
        type : Joi.string().min(4).required()    
    });
    const {error} = schema.validate(req.body);
    if(error) return res.status(400).send(error.details[0].message);

    //spice(indexof,delete count)

    const index = movies.indexOf(Delete);
    movies.splice(index,1)

    res.send(Delete)


})


app.listen(20000,()=>{
    console.log('listening to port 20000...')
})