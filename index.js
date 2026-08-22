const express = require("express");
const app = express();
const port =  8080;

const path = require("path");
import { v4 as uuidv4 } from 'uuid';

uuidv4(); // ⇨ 'b18794e8-5d0d-417c-b361-ba38e78411b4'


app.use(express.urlencoded({ extended: true }));
app.set ("view engine" , "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req,res) => {
    res.send("server is running very well");
});

let posts = [
{
    id: uuidv4(),
username : "apna college",
content : "I love coding"
},
{
    id: uuidv4(),
    username: "Rahul ",
    content : "loves to learning something new"
},
{
    id: uuidv4(),
    username: "Pradeep",
    content : "Loves to exploring"

},
];

app.get("/posts", (req,res) => {
    res.render ("index.ejs" , {posts : posts});
});

app.get("/posts/new", (req,res) => {
    res.render("new.ejs");
});

app.post("/posts",(req,res) => {
   let {username , content} = req.body;
   posts.push({username , content});
    res.redirect("/posts");
});

app.get("/posts/:id", (req,res) => {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
res.render("show.ejs"); 
    
   
});

app.listen(port, () => {
    console.log(`Server is running on the port ${port}`);
});