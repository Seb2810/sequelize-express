import { Model, DataTypes, Association } from 'sequelize';
import connection from '../sequelize'; 
import Kid  from './kid';
//import  KidAttributes from './kid';
import model, { NonAttribute } from 'sequelize/types/model';
import { HasManyGetAssociationsMixin } from 'sequelize';

 interface ToyAttributes {
  id?: number;
  name: string;
  price: number;
  quantity: number;
  updatedAt?: Date;
  deletedAt?: Date;
  createdAt?: Date;
}


class Toy extends Model<ToyAttributes > implements ToyAttributes {

  
//declare getKids : HasManyGetAssociationsMixin<Kid> 
  /*
  static find(arg0: (a: any) => boolean) {
    throw new Error("Method not implemented.");
  }
    */
 /* static getKids() {
    throw new Error("Method not implemented.");
  }*/

 

  declare id: number;
  declare name: string;
  declare price: number;
  declare quantity: number;
  declare readonly updatedAt: Date;
  declare readonly createdAt: Date;
  static dataValues: any;
 
 /* declare kids?: NonAttribute<Kid>;
  declare static associations: {
    kids: Association<Toy, Kid>;
  };
 // static id: any;
 //public getKids!: HasManyGetAssociationsMixin<Kid> ;
  //public static getKids: HasManyGetAssociationsMixin<Kid>;

 /* static associate(models: any) {
    // define association here
    Toy.hasMany(Kid)
  }*/
}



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
    sequelize: connection,
    modelName: 'Toy',
  
  }
  
);

//Toy.hasMany(Kid)

export default Toy;


