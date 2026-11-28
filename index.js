require("dotenv").config();
const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));


const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'myapp',
  password: process.env.DB_PASSWORD,
});

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password()
  ];
}

app.get("/", (req, res) =>{
  let q = `SELECT COUNT(*) FROM user`;
   try{
      connection.query(q, (err,result) => {
      if (err) throw err;
      let count = result[0]["COUNT(*)"];
      res.render("home.ejs", {count});
     });
    }catch(err){
     console.error(err);
     res.send("some error in database");
  }
});
// show route

app.get("/user", (req,res) =>{
  let q = `SELECT * FROM user`;
  try{
      connection.query(q, (err,users) => {
      if (err) throw err;
      res.render("show.ejs", {users});
     });
    }catch(err){
     console.error(err);
     res.send("some error in database");
  }
});

// edit route
app.get("/user/:id/edit", (req,res) =>{
  let {id} = req.params;
  let q = `SELECT * FROM user WHERE id = '${id}'`;
     try{
      connection.query(q, (err,result) => {
      if (err) throw err;
      let user = result[0];
      res.render("edit.ejs",{user});
     });
    }catch(err){
     console.error(err);
     res.send("some error in database");
  }
});

//update route
app.patch("/user/:id", (req,res) =>{
   let {id} = req.params;
   let {password: formPass, username: newUsername} = req.body;
   let q = `SELECT * FROM user WHERE id = '${id}'`;
     try{
      connection.query(q, (err,result) => {
      if (err) throw err;
      let user = result[0];
      if(formPass != user.password){
        res.send("Wrong password");
      }else{
        let q2 = `UPDATE user SET username = '${newUsername}' WHERE id = '${id}'`;
        connection.query(q2, (err,result) => {
          if (err) throw err;
          res.redirect("/user");
        });
      }
     });
    }catch(err){
     console.error(err);
     res.send("some error in database");
  }

});


app.listen("8080", ()=>{
  console.log("server is running on port 8080");
});











// let q = "INSERT INTO user (id, username, email, password) VALUES ?";
// let users = [
//   ["123b", "123usernameb", "abcb@gmail.com", "abcb"],
//   ["123c", "123usernamec", "abcc@gmail.com", "abcc"],
// ];
// let data = [];
// for(let i = 1; i<97; i++){
//   data.push(getRandomUser());
// }
// try{
// connection.query(q, (err,result) => {
//   if (err) throw err;
//   console.log(result);
// });
// }catch(err){
//   console.error(err);
// }

// connection.end();

