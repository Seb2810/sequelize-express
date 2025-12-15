import { BuildOptions, ForeignKey } from "sequelize";
import {
  Model,
  Sequelize,
  type InferAttributes,
  type InferCreationAttributes,
  type BelongsToGetAssociationMixin,
  type BelongsToSetAssociationMixin,
  type BelongsToCreateAssociationMixin,
  type HasManyGetAssociationsMixin,
  type HasManyCountAssociationsMixin,
  type HasManyHasAssociationsMixin,
  type HasManySetAssociationsMixin,
  type HasManyAddAssociationsMixin,
  type HasManyRemoveAssociationsMixin,
  type HasManyHasAssociationMixin,
  type HasManyAddAssociationMixin,
  type HasManyRemoveAssociationMixin,
  type HasManyCreateAssociationMixin,
  DataTypes,
} from "sequelize";
//import Kid from '../models/kid';

/*
interface ToyAttributes {
    id?: number;
    name: string;
    price: number;
    quantity: number;
    updatedAt?: Date;
    createdAt?: Date;
   // kids?: KidAttributes[] | KidAttributes['toyId'][];
  }
*/
   
/*
interface KidAttributes {
  id?: number;
  name: string;
  firstname : string;
  toyId:number;
  updatedAt?: Date;
  createdAt?: Date;
}
*/


const sequelize = new Sequelize(
    'nameuser',
    'root',
   'root',
    
     {
       host: 'localhost',
       dialect: 'mysql'
     }
   );
// We recommend you declare an interface for the attributes, for stricter typechecking


interface  ToyAttributes extends Model<InferAttributes<ToyAttributes>, InferCreationAttributes<ToyAttributes>> {

   // getKids: HasManyGetAssociationsMixin<typeof Kid>;
    // setRoles...
    // addRoles...
  // Some fields are optional when calling UserModel.create() or UserModel.build()

    id?: number;
     name: string;
    price: number; // for nullable fields
    quantity: number;
  
    // timestamps!
    // createdAt can be undefined during creation
      createdAt?: Date ;
    // updatedAt can be undefined during creation
      updatedAt?: Date;
     getKids : HasManyGetAssociationsMixin<typeof Kid> ;
}




interface KidAttributes extends Model<InferAttributes<KidAttributes>, InferCreationAttributes<KidAttributes>> {

  
 id?: number;
   //  getToys: BelongsToGetAssociationMixin<typeof Toy>;
    // foreign keys are automatically added by associations methods (like Project.belongsTo)
    // by branding them using the `ForeignKey` type, `Project.init` will know it does not need to
    // display an error if ownerId is missing.
   
     name: string;
      firstname: string;
    // `owner` is an eagerly-loaded association.
    // We tag it as `NonAttribute`
     //toyId: ForeignKey<typeof Toy['id']>;
   // declare owner?: NonAttribute<Toy>;
    toyId : ForeignKey<number>;
    // createdAt can be undefined during creation
      createdAt?: Date;
    // updatedAt can be undefined during creation
      updatedAt?: Date;
   // declare getKids: HasManyGetAssociationsMixin<typeof Kid>

}

type UserStatic = typeof Model
    & { association: (models: any) => void }
    & { new(values?: Record<string, unknown>, options?: BuildOptions): ToyAttributes }

const Toy = sequelize.define<ToyAttributes>(
    'Toys',
    {
    id: {type :DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true},
        name: DataTypes.STRING,
        price: DataTypes.INTEGER,
        quantity :DataTypes.INTEGER,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE ,
       
     
     
});


const Kid = sequelize.define<KidAttributes>(
    'Kids',
    {
        id: {type :DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true},
   name: DataTypes.STRING,
  firstname: DataTypes.STRING,
  toyId:DataTypes.INTEGER,
  createdAt: DataTypes.DATE,
  updatedAt: DataTypes.DATE 
 
});


Toy.hasMany(Kid, {
    foreignKey: "toyId",
    onDelete: 'CASCADE',
    hooks: true 
      });

  Kid.belongsTo(Toy ,{ onDelete: 'CASCADE' });
  
 //Toy.getKids()
 

 
    sequelize.authenticate().then(() => {
    console.log('Connection has been established successfully.');
  }).catch((error: any) => {
    console.error('Unable to connect to the database: ', error);
  });
  
  
  sequelize.sync({ force: false });
  console.log("All models were synchronized successfully. model2 running");


  console.log("\nAttributes");
  for (let attr of Object.keys(Kid.getAttributes)) {
      console.log(Kid.name + '.' + attr);
  }
/*const retour = Toy.getKids
console.log('RETOUR=======> ',retour)
*/
/*
async function doStuff() {
  const instance = await Toy.findAll({
    where: {
      Kid[toyId] : Toy.id
      }
  })

//  console.log(instance.id);
}
*/
export default {
    Sequelize,
    Toy,
    Kid,
  
  }