import { gql } from "apollo-server-express"; //will create a schema
const Schema = gql`

  type Toy {
    id: ID,
    name: String,
    price: Int,
    quantity : Int,
    kids: [Kid]
  }

  type Kid {
   id: ID,
   name:String,
  firstname:String,
  toyId:Int,
 toys:Toy

  }




union Kidntoy = Toy | Kid

  #handle user commands
  type Query {
    getAllToys: [Toy] 
     getAllKids: [Kid]
        kids: [Kid]
          toys: [Toy]
   #getToy(id: Int): [Toy]   

    #toyd : [Toy]
   
        }

    type Mutation{
createToy(
    name: String,
    price: Int,
    quantity : Int,
):Toy


 addToy(
  name: String,
    price: Int,
    quantity : Int,
 Name:String,
  firstname:String,
  toyId: Int
 
   ):Toy

  updateToy(
id: Int,
name: String,
price: Int,
quantity : Int,

): Toy

destroyToy(
id: Int, 

 ) :Toy

}

`;
export default Schema; 
//export this Schema so we can use it in our project