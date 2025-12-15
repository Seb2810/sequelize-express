
import db from './index.ts'
import connection from '../sequelize'; 
import {
    Association, DataTypes, HasManyAddAssociationMixin, HasManyCountAssociationsMixin,
    HasManyCreateAssociationMixin, HasManyGetAssociationsMixin, HasManyHasAssociationMixin,
    HasManySetAssociationsMixin, HasManyAddAssociationsMixin, HasManyHasAssociationsMixin,
    HasManyRemoveAssociationMixin, HasManyRemoveAssociationsMixin, Model, ModelDefined, Optional,
    Sequelize, InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute, ForeignKey,
    WhereAttributeHashValue,
    BelongsToGetAssociationMixin,
  } from 'sequelize';

  
 //const sequelize = new Sequelize('mysql://root:asd123@localhost:3306/mydb');


 
interface ToyAttributes {
    id?: number;
    name: string;
    price: number;
    quantity: number;
    updatedAt?: Date;
    deletedAt?: Date;
    createdAt?: Date;
  //getKids:HasManyGetAssociationsMixin<Kid>;
  }

  
interface KidAttributes {
    id?: number;
    name: string;
    firstname : string;
    toyId:number;
    updatedAt?: Date;
    createdAt?: Date;
    
    
  }

  type ToyCreationAttributes = Optional<ToyAttributes, 'id'>;
  

  type KidCreationAttributes = Optional<KidAttributes, 'id'>;

 // type getKids = HasManyGetAssociationsMixin<Kid>



 const sequelize = new Sequelize(
    'nameuser',
    'root',
   'root',
    
     {
       host: 'localhost',
       dialect: 'mysql'
     }
   );
  


  // 'projects' is excluded as it's not an attribute, it's an association.

  class Toy extends Model implements ToyAttributes  {
    
   
    // id can be undefined during creation when using `autoIncrement`
    public id!: CreationOptional<number>;
    public name!: string;
    public price!: number; // for nullable fields
    public quantity!: number;
  
    // timestamps!
    // createdAt can be undefined during creation
    public createdAt!: CreationOptional<Date>;
    // updatedAt can be undefined during creation
    public updatedAt!: CreationOptional<Date>;
 //  public getKids!: HasManyGetAssociationsMixin<KidAttributes>;
    // Since TS cannot determine model association at compile time
    // we have to declare them here purely virtually
    // these will not exist until `Model.init` was called.
    // Note the null assertions!
   
declare getKids:HasManyGetAssociationsMixin<Kid> 

    public readonly kids?: Kid[];

    public static associations: {
      kids: Association<Toy, Kid>;
    };
   // static getKids: any;
  
   static initModel(sequelize: Sequelize): void {

    Toy.init(
      {
          id: {
              allowNull: false,
              autoIncrement: true,
              primaryKey: true,
              type: DataTypes.NUMBER,
            },
            name: {
              allowNull: false,
              type: DataTypes.STRING,
            },
            price: {
              allowNull: false,
              type: DataTypes.DECIMAL(10, 2),
            },
            quantity: {
              allowNull: false,
              type: DataTypes.INTEGER,
              defaultValue: 0,
            },
            createdAt: {
              allowNull: false,
              type: DataTypes.DATE,
            },
            updatedAt: {
              allowNull: false,
              type: DataTypes.DATE,
            },
          },
         
          {
            sequelize: sequelize,
            tableName: "Toys",
            modelName: 'Toy',
          
          }
    );
    
   

   }

  }
  
  class Kid extends Model implements KidAttributes{
    // id can be undefined during creation when using `autoIncrement`

  
    public id!: CreationOptional<number>;
    public getToys!: BelongsToGetAssociationMixin<Toy>;
    // foreign keys are automatically added by associations methods (like Project.belongsTo)
    // by branding them using the `ForeignKey` type, `Project.init` will know it does not need to
    // display an error if ownerId is missing.
   
    public name!: string;
    public firstname!: string;
    // `owner` is an eagerly-loaded association.
    // We tag it as `NonAttribute`
    public toyId!: ForeignKey<Toy['id']>;
   // declare owner?: NonAttribute<Toy>;
  
    // createdAt can be undefined during creation
    public createdAt!: CreationOptional<Date>;
    // updatedAt can be undefined during creation
    public updatedAt!: CreationOptional<Date>;

      
   static initModel(sequelize: Sequelize): void {
    

Kid.init(
  {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.NUMBER,
    },
    name: {
      allowNull: false,
      type: DataTypes.STRING,
    },
    firstname: {
        allowNull: false,
        type: DataTypes.STRING,
    },
    createdAt: {
      allowNull: false,
      type: DataTypes.DATE,
    },
    updatedAt: {
      allowNull: false,
      type: DataTypes.DATE,
    },
    toyId: {
        field: "toyId",
        type: DataTypes.INTEGER,
        references: {
            model: "Toy",
            key: "id",
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
    },
  },
  {
    sequelize: sequelize,
    tableName: "Kids",
    modelName: 'Kid',
  }
);

  
  }


}
  
  /*interface ToyInstance extends Model<Toy, ToyAttributes>, ToyAttributes {
    getKids: HasManyGetAssociationsMixin<Kid>;
    // setRoles...
    // addRoles...
    // addRole...
    // createRole...
    // removeRole...
    // removeRoles...
    // hasRole...
    // hasRoles...
    // countRoles...
 }

 */

 Kid.initModel(sequelize);
 Toy.initModel(sequelize);
  
  
  // Here we associate which actually populates out pre-declared `association` static and other methods.
  Toy.hasMany(Kid, {
    sourceKey: 'id',
    foreignKey: 'toyId',
    as: 'projects' // this determines the name in `associations`!
  });
  
  Kid.belongsTo(Toy, { targetKey: 'id' });





  sequelize.sync({ force: false });
  console.log("All models were synchronized successfully.");
 
 
  //const retour = Kid.getKids();
  //console.log('RETOUR=======> ',retour)
  
 /*
  (async () => {
    await sequelize.sync();
 
  })();
  */
  export default {
    Sequelize,
    Kid,
    Toy,
  


  }


