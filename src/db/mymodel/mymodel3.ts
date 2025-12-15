import sequelize, { Sequelize } from "sequelize";
import {
    Model,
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
  
  const seq = new Sequelize(
    'nameuser',
    'root',
   'root',
    
     {
       host: 'localhost',
       dialect: 'mysql'
     }
   );
  // define helper types
  type PostfixProperties<PropTypes, Postfix extends string> = {
    [P in keyof PropTypes as `${Exclude<P, symbol>}${Postfix}`]: PropTypes[P];
  };
  
  type Prettify<T> = { [P in keyof T]: T[P] };
  
  // association mixin interfaces
  type BelongsToMixin<
    AssociatedModel extends Model,
    PrimaryKeyType,
    Name extends string,
  > = PostfixProperties<
    {
      get: BelongsToGetAssociationMixin<AssociatedModel>;
      set: BelongsToSetAssociationMixin<AssociatedModel, PrimaryKeyType>;
      create: BelongsToCreateAssociationMixin<AssociatedModel>;
    },
    Capitalize<Name>
  >;
  
  type HasManyMixin<
    AssociatedModel extends Model,PrimaryKeyType, SingularName extends string,PluralName extends string, > = Prettify<
    PostfixProperties<
      {
        getKids : HasManyGetAssociationsMixin<AssociatedModel>;
        get: HasManyGetAssociationsMixin<AssociatedModel>;
        count: HasManyCountAssociationsMixin;
        has: HasManyHasAssociationsMixin<AssociatedModel, PrimaryKeyType>;
        set: HasManySetAssociationsMixin<AssociatedModel, PrimaryKeyType>;
        add: HasManyAddAssociationsMixin<AssociatedModel, PrimaryKeyType>;
        remove: HasManyRemoveAssociationsMixin<AssociatedModel, PrimaryKeyType>;
      },
      Capitalize<PluralName>
    > &
      PostfixProperties<
        {
          has: HasManyHasAssociationMixin<AssociatedModel, PrimaryKeyType>;
          add: HasManyAddAssociationMixin<AssociatedModel, PrimaryKeyType>;
          remove: HasManyRemoveAssociationMixin<AssociatedModel, PrimaryKeyType>;
          create: HasManyCreateAssociationMixin<AssociatedModel>;
        },
        Capitalize<SingularName>
      >
  >;
  

  interface Kid extends BelongsToMixin<Toy, number, "Toy"> {}

  class Kid extends Model<InferAttributes<Kid>, InferCreationAttributes<Kid>>   {
   


    declare id: number;
  
    declare name: string;
    declare firstname : string;
    declare toyId:number;
    declare updatedAt?: Date;
    declare createdAt?: Date;
    declare getToy: BelongsToGetAssociationMixin<Toy>;
   // declare get :  BelongsToGetAssociationMixin<>
    //declare getKids: HasManyGetAssociationsMixin<Kid>; 
    // ...
  }
  // define models
  /*
  interface Foo extends BelongsToMixin<Bar, number, "Bar"> {}
  class Foo extends Model<InferAttributes<Foo>, InferCreationAttributes<Foo>> {
    declare id: number;
    // ...
  }
  */
  interface Toy extends HasManyMixin<Kid, number, "Kid" , "Kids"> {}

  class Toy extends Model<InferAttributes<Toy>, InferCreationAttributes<Toy>> {
    declare id: number;
    declare name: string;
    declare price: number; // for nullable fields
    declare quantity: number;
  
    // timestamps!
    // createdAt can be undefined during creation
    declare createdAt?: Date ;
    // updatedAt can be undefined during creation
    declare  updatedAt?: Date;
    // ...
  }

 /* class Bar extends Model<InferAttributes<Bar>, InferCreationAttributes<Bar>> {
    declare id: number;
    // ...
  }
    */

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
          sequelize: seq,
          tableName: "Toys",
          modelName: 'Toy',
        
        }
  );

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
      sequelize: seq,
      tableName: "Kids",
      modelName: 'Kid',
    }
  );


 


  Toy.hasMany(Kid, {
    sourceKey: 'id',
    foreignKey: 'toyId',
    as: 'projects' // this determines the name in `associations`!
  });
  


  Kid.belongsTo(Toy, { targetKey: 'id' });

  /*const createTodos = async (req : any , res:any) => {

await Kid.getToy(Toy)
 
}
*/

console.log("\nAttributes");
  for (let attr of Object.keys(Model[Kid].attributes)) {
      console.log(Model[Kid].name + '.' + attr);
  }
  // define association(s)
 // Foo.belongsTo(Bar);
// Foo.belongsTo(Bar);
  // create instance
 // const foo = Foo.build({ id: 42 });
  
  // use typed mixin!
  //foo.createBar({ id: 88 });