const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost/playground')
 .then(()=> console.log('connected to Mongodb'))
 .catch(err => console.log('could not connect to MongoDB'))

const courseSchema  = new mongoose.Schema({
    name:String,
    author:String,
    tags:[String],
    date: {type : Date, default : Date.now},
    isPublished: Boolean
}) ;
const Course = mongoose.model('Course',courseSchema);


async function createCourse(){
const course = new Course({
    name: 'Angular Course',
    author: 'Mosh',
    tags: ['angular','frontend'],
    isPublished: true
});

const result = await course.save();
console.log(result);
}

async function getCourses(){
    const courses = await Course
    .find({author:'Mosh',isPublished: true})
    .skip((pageNumber -1)* pageSize)
    .countDocuments()
    .limit(pageSize)
    .sort({name:1})
    .select({name: 1,tag:1});
    console.log(courses);
}

getCourses();