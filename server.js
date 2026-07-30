console.log("hello")
const express = require('express')
const mongoose = require('mongoose')
const cors=require('cors')
mongoose.connect("mongodb://localhost:27017/Placement")
.then(() => {
    console.log("Mongodb connected")
}).catch(() => {
    console.log("Not")
})



let holy_place = new mongoose.Schema({
    comp: String, 
    pack: Number, 
    name: String, 
    dept: String, 
    status: String  
})
const data = mongoose.model("placement", holy_place)

const app = express()

app.use(express.json()) 
app.use(cors())

app.post("/create", (req,res) => {
    // let {comp,pack,name,dept,status} = req.body;
    const add = new data(req.body)
    add.save()
    // place.push({
    //     'placement_id': place.length+1, 
    //     'comp': comp, 
    //     'pack': pack, 
    //     'stu_name':name,
    //     'dept':dept, 
    //     'status': status 
    // })
    
    // let comp = req.body.comp
    res.status(200).json({'placement': 'Stored'})
})

app.get("/", async (req,res) => {
    const a = await data.find()
    res.status(200).json({'data': a})
})

// update - put or patch

app.put('/update/:id', async (req,res) => {
    const place_id = req.params.id // Id get

    const student = await data.findByIdAndUpdate(
        place_id,req.body,
        {
            new: true
        }
    )
    
    // console.log(place_id)
    // req.body.name
    
    // let student = place.find(s => s.placement_id===place_id)
    // update/1 
    // 1 - place_id
    // placement_id = place_id

    
    /*

    {
  "data": {
    "placement_id": 1,
    "comp": "Zoho",
    "package": 14,
    "stu_name": "Dharshana",
    "dept": "MBA",
    "status": "placed"
  }
}

    */
    // console.log(student) 



    // let {comp,pack,name,dept,status} = req.body;

    // student.comp = comp;
    // student.package = pack;
    // student.stu_name = name;
    // student.dept = dept;
    // student.status = status

    res.status(200).json({"data":student})
})


app.delete("/delete/:id", async (req, res) => {
    const id = req.params.id;

    const delete_user = await data.findByIdAndDelete(id)

    res.status(200).json({
        message: "Deleted Successfully",
        data: delete_user
    });
});


app.listen(3000, () => {
    console.log("Server is running in 3000")
})