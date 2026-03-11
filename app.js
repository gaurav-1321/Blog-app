import bodyParser from "body-parser";
import express from "express";
const app=express();
const PORT=3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine","ejs");
let id=1;
app.get("/",(req,res)=>{
  res.render("index",{posts});
});
app.get("/create",(req,res)=>{
res.render("create");
});
app.post("/create",(req,res)=>{
const newPost={
  id:id++,
  username:req.body.username,
  title:req.body.title,
  content:req.body.content,
  date:req.body.date
};
posts.push(newPost);
res.redirect("/");
});

app.get("/edit/:id", (req, res) => {

  const postid = parseInt(req.params.id);
  const post = posts.find(p => p.id === postid);

  res.render("edit", { post });

});
app.post("/edit/:id", (req, res) => {

  const postid = parseInt(req.params.id);
  const post = posts.find(p => p.id === postid);

  post.username = req.body.username;
  post.title = req.body.title;
  post.content = req.body.content;
  post.date = req.body.date;

  res.redirect("/");

});
app.get("/delete/:id",(req,res)=>{
const postId = parseInt(req.params.id);
const post = posts.find(p=>p.id === postId);
res.render("delete",{post});
});
app.post("/delete/:id",(req,res)=>{

const postId = parseInt(req.params.id);

const index = posts.findIndex(p => p.id === postId);

if(index !== -1){
  posts.splice(index,1);
}

res.redirect("/");

});



app.listen(PORT, console.log("Server is running"));

const posts = [
{
id:1,
username:"Gaurav",
title:"Learning Node.js",
content:"Node.js allows developers to run JavaScript on the server side. It is fast, scalable, and widely used for backend development. Many modern applications rely on Node.js for building APIs.",
date:"2026-03-01"
},
{
id:2,
username:"Amit",
title:"Express Basics",
content:"Express is a lightweight framework for Node.js. It helps developers create web servers and APIs quickly. Routing and middleware make application logic easier to manage.",
date:"2026-03-01"
},
{
id:3,
username:"Riya",
title:"Why Learn JavaScript",
content:"JavaScript powers the majority of websites today. It runs in the browser and also on servers using Node.js. Learning JavaScript opens many opportunities in web development.",
date:"2026-03-02"
},
{
id:4,
username:"Karan",
title:"Frontend vs Backend",
content:"Frontend development focuses on user interfaces and design. Backend development handles data processing and server logic. Both together create a complete web application.",
date:"2026-03-02"
},
{
id:5,
username:"Neha",
title:"Getting Started with Coding",
content:"The best way to start coding is by building small projects. Practice regularly to improve your problem-solving skills. Consistency matters more than speed in learning.",
date:"2026-03-02"
},
{
id:6,
username:"Rahul",
title:"Importance of Git",
content:"Git is a version control system that tracks changes in code. It helps developers collaborate and manage projects efficiently. Platforms like GitHub make sharing code easier.",
date:"2026-03-03"
},
{
id:7,
username:"Anjali",
title:"Understanding APIs",
content:"APIs allow different software applications to communicate. They send and receive data using HTTP requests. Most modern applications rely heavily on APIs.",
date:"2026-03-03"
},
{
id:8,
username:"Vikas",
title:"Learning HTML",
content:"HTML is the basic building block of web pages. It defines the structure and layout of content on a website. Every web developer must understand HTML fundamentals.",
date:"2026-03-03"
},
{
id:9,
username:"Sneha",
title:"CSS Styling Tips",
content:"CSS controls the design and layout of web pages. Using Flexbox and Grid makes responsive layouts easier. Good styling improves the overall user experience.",
date:"2026-03-04"
},
{
id:10,
username:"Rohit",
title:"Debugging Code",
content:"Debugging is the process of finding and fixing errors in code. Tools like browser developer tools help identify issues quickly. A good developer spends time understanding bugs.",
date:"2026-03-04"
},
{
id:11,
username:"Arjun",
title:"JavaScript Arrays",
content:"Arrays store multiple values in a single variable. They are useful when handling lists of data. Methods like map and filter make arrays powerful.",
date:"2026-03-04"
},
{
id:12,
username:"Priya",
title:"Functions in JavaScript",
content:"Functions are reusable blocks of code. They help organize logic and reduce repetition. JavaScript supports both regular and arrow functions.",
date:"2026-03-04"
},
{
id:13,
username:"Mohit",
title:"Async JavaScript",
content:"Asynchronous programming allows tasks to run without blocking execution. It improves performance in web applications. Promises and async/await simplify async operations.",
date:"2026-03-05"
},
{
id:14,
username:"Nisha",
title:"Promises Explained",
content:"Promises represent the result of asynchronous operations. They can be resolved or rejected based on outcomes. Promises make handling async code easier.",
date:"2026-03-05"
},
{
id:15,
username:"Deepak",
title:"Node Modules",
content:"Modules help organize code into separate files. They allow developers to reuse functionality across projects. Node.js has many built-in modules.",
date:"2026-03-05"
},
{
id:16,
username:"Meena",
title:"Understanding Middleware",
content:"Middleware functions run during request processing in Express. They can modify requests and responses. Middleware is useful for authentication and logging.",
date:"2026-03-05"
},
{
id:17,
username:"Varun",
title:"Routing in Express",
content:"Routing defines how a server responds to client requests. Express makes routing simple using methods like GET and POST. Proper routing keeps code organized.",
date:"2026-03-06"
},
{
id:18,
username:"Simran",
title:"EJS Templates",
content:"EJS allows embedding JavaScript inside HTML templates. It helps generate dynamic pages on the server. Developers often use EJS with Express applications.",
date:"2026-03-06"
},
{
id:19,
username:"Ravi",
title:"Backend Development",
content:"Backend development handles server logic and database communication. It processes user requests and sends responses. Technologies like Node.js power many backend systems.",
date:"2026-03-06"
},
{
id:20,
username:"Pooja",
title:"Learning GitHub",
content:"GitHub is a platform for hosting and collaborating on code. Developers use it to manage projects and contribute to open source. Learning GitHub is essential for teamwork.",
date:"2026-03-06"
}
];