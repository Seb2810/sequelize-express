import Express from "express";
import Toy from "./db/models/toy";
import Kid from "./db/models/kid";
const App = Express();

App.use(Express.json());

// Define route to handle GET request for all products
App.get('', async (req, res) => {
  console.log('start...')
  //Toy.getKids()
  
  try{
    res.send(await Toy.findAll())
  }catch(err){
    console.error(err);
    res.status(500).send("Unexpected error occurred on server!");
  }


})

const port = 3000;
App.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})