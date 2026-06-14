//node modules.
//1. fs ==> file system
//2. http ==> server create
//3. path ==> path handle

const express = require ("express");
const cors = require ("cors")
const fs = require("fs")

const app = express ()
const PORT = 5000;
const FILE = "reviews.json";

app.use(cors());
app.use(express.json());

if(!fs.existsSync(FILE)){
    fs.writeFileSync(FILE,"[]")
}

function getData(){
    return JSON.parse(fs.readFileSync(FILE));

}

function saveData(data){
    fs.writeFileSync(FILE,JSON.stringify(data,null,2))
}
/*CREATE*/
app.post("/reviews",(req,res)=>{
    const reviews = getData();
    const newReview={
        id:Date.now(),
        name:req.body.name,
        message:req.body.message
    }
    reviews.push(newReview)
    saveData(reviews);
    res.json(newReview)
})

app.get ("/reviews",(req,res)=>{
    res.json(getData())
});


app.put("/reviews/:id", (req, res) => {
    const reviews = getData();

    const reviewIndex = reviews.findIndex(
        review => review.id == req.params.id
    );

    if (reviewIndex === -1) {
        return res.status(404).json({ message: "Review not found" });
    }

    reviews[reviewIndex] = {
        ...reviews[reviewIndex],
        name: req.body.name,
        message: req.body.message
    };

    saveData(reviews);

    res.json(reviews[reviewIndex]);
});

app.delete("/reviews/:id", (req, res) => {
    let reviews = getData();

    reviews = reviews.filter(
        review => review.id != req.params.id
    );

    saveData(reviews);

    res.json({ message: "Review deleted" });
});

app.listen(PORT,()=>{
    console.log("Server running on port 5000")
})