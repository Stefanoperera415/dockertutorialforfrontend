const express = require('express');

const app = express();

const PORT =  5000;


app.get('/posts',async (req, res) => {
  try{
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
    const data = await response.json();
    res.json(data);
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get("/posts/:id", async (req, res) => {
  const {id}= req.params;
  try{
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await response.json();
    res.json(data);
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'Internal  Server Error' });
  }

});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


