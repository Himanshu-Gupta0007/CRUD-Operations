const express = require('express');
const userModels = require('./models/user');
const methodOverride = require('method-override');

const app = express();
const path = require("path");
const { model } = require('mongoose');


app.set("view engine" , "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,'public')));
app.use(methodOverride('_method'));




app.get("/" , function(req,res){
    res.render('index')
})


app.get("/read", async function (req, res) {
  const users = await userModels.find(); 
  res.render("read", { users });        
});


// GET route to render edit form
app.get("/edit/:userid", async function (req, res) {
  try {
    const user = await userModels.findOne({ _id: req.params.userid });
    if (!user) return res.status(404).send("User not found");
    res.render("edit", { user });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// POST route to update user
app.post("/update/:userid", async function (req, res) {
  try {
    const { name, email, image } = req.body;
    await userModels.findOneAndUpdate(
      { _id: req.params.userid },
      { name, email, image },
      { new: true }
    );
    res.redirect("/read");
  } catch (err) {
    console.error(err);
    res.status(500).send("Update failed");
  }
});




app.delete("/delete/:id", async function (req, res) {
  const user = await userModels.findOneAndDelete({_id: req.params.id}); 
  res.redirect("/read");        
});


app.post("/create" ,async function(req,res){
    let {name, email ,image} = req.body;

  let createuser =  await userModels.create({
        name,
        email,
        image, 



    });
    res.send(createuser)
    
})

app.listen(3000);