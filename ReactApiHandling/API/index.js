import express from 'express';

const app = express();

app.get('/api/products', (req,res)=>{

    const products = [
        {id:1, name:'shirt', price:100},{id:2, name:'pant', price:200},
        {id:3, name:'jeans', price:300},{id:4, name:'kurta', price:400},
        {id:5, name:'t-shirt', price:500},{id:6, name:'suit', price:600},
    ];

// applying for query params for filtering and sorting



    if (req.query.search) {
        const searchProduct =(products.filter((p)=> p.name.includes(req.query.search)));
        res.send(searchProduct);
        return;
    };
    console.log('printing after the search query');

  setTimeout(() => {
    res.send(products);
  }, 3000); // Simulate a 3-second delay



})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})