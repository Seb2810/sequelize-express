//import Toy from "../src/db/mymodel/mymodel2";
//import Kid from "../src/db/mymodel/mymodel2";
import Toy from "../src/db/models/toy";
import Kid from "../src/db/models/kid";
import Sequelize from "sequelize";
import { Identifier } from "sequelize";

const z : number=0;
//const y : number = 0;

/*
toys{
     id
    name
    price
    quantity
  
 kids {
  id
  name
  
 } 
}

}

*/

const Resolvers = {

  Toy: {
  //async kids(parent: Kid ) {
    kids:  (parent : Toy) => {
      
      console.log('parent ',parent)
      console.log('parent.dataValues.id ==========>', parent.dataValues.id )
       return Kid.findAll({
        where: {toyId: parent.dataValues.id}
       })
      // return Toy.getKids();
   // return  Sequelize.Toy.getKids();
    }
 
},



  Query: {


    kids:  () => { 
      return  Kid.findAll()
    },

    toys:  () => { return  Toy.findAll()},

},

Mutation: {

  createToy: async (
    _: any,
    {
      name,
      price,
      quantity
    }: {
      name: string;
      price: number;
      quantity: number;
    }
  ) => {
    try {
      return await Toy.create({
        name,
        price,
        quantity
      });
    } catch (error: any) {
      console.log("error : ",error)

}

},
//create toy include kid

addToy: async (
  parent: Kid,
  {
    name,
    price,
    quantity,
    Name,
  firstname,
  toyId

  }: {
    name: string;
    price: number;
    quantity: number;
    Name:string;
  firstname:string;
  toyId : number | undefined ;
  }
) => {

const crerjouet =  await Toy.create(
    {
      name,
    price,
    quantity,
    
   
    }
  )

console.log('crerjouet ',crerjouet)

  const z  =  await Toy.findAll({attributes: [
    'id'],
    where: {
      name: name,
    },
 
    }).then(function(entries){

      console.log('entries===========>' , entries)
      entries.forEach(function (value) {
        console.log('id*******' ,value.dataValues.id);
      //console.log('entries===========>' , entries.Toy.dataValues)
      //only difference is that you get users list limited to 1
     Kid.create(
        {
       
          name:Name,
        firstname : firstname,
        toyId  : value.dataValues.id  
      
       
        }
      )

    })
      
    })
  
},
//UPDATE TOY
updateToy : async (parent: Kid,
{
  id,
  name,
  price,
  quantity,
 

}: {
  id: number;
  name: string;
  price: number;
  quantity: number;
 
}
) => {


  const updatedata = await Toy.update(
    {
      name,
    price,
    quantity
    },
    {
      where: {
        id: id,
      }
    }
   ).then(function(a){
   console.log('updatedata ==> ',a);
   }).catch((err) => {
    console.log(err);
  })
},

//DELETE it automatically delete corresponding kid due to the configuration ON DELETE CASCADE
destroyToy :async (parent: Kid,
  {
    id,
 
   
  
  }: {
    id: number;
   
   
  }
  ) => {
    const destroyedclt = await Toy.destroy(
      { where: { id } },
     
    ).then(function(e){
  
    console.log('destroyedclt ==> ',e);
  })


 }


}

}
//end of code

  export default Resolvers;


  /*
mutation createToy{

  createToy(name:"maxitrain", price: 12, quantity: 5) {

  name,
  price,
 quantity
  }
   
  
}

mutation  addToy(name: "He-Man10", price: 12, quantity: 10, Name: "Blanco", firstname: "Michele" ,toyId: null) {
    name,
    price,
    quantity,
 
   }
}

updateToy(name: "Optimus Prime", price: 10, quantity: 2 ,id:10) {
  
     name,
    price,
    quantity,
  }

  */