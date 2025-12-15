import { Model, DataTypes, Association } from 'sequelize';
import connection from '../sequelize'; 
import { ForeignKey, NonAttribute } from "sequelize";
import Toy from './toy';
//import ToyAttributes from './toy';


 interface KidAttributes {
  id?: number;
  name: string;
  firstname : string;
  toyId:number | undefined;
  updatedAt?: Date;
  createdAt?: Date;
  
}


class Kid extends Model<KidAttributes > implements KidAttributes {



  declare id: number;
  declare name: string;
  declare firstname: string;
  declare  toyId: number;
  declare readonly updatedAt: Date;
  declare readonly createdAt: Date;
  /*
  declare toys?: NonAttribute<Toy>;
  declare static associations: {
    toys: Association<Toy, Kid>;
  };
  -/
/*  static associate(models: any) {
    // define association here
    Kid.belongsTo(models.Toy, {
      foreignKey: {
        name: 'toyId',
        allowNull: false
      },
      as: 'amor'
    });
  }
    */
}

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
    sequelize: connection,
    modelName: 'Kid',
  }
);
// associate

Toy.hasMany(Kid, {
  foreignKey: "toyId",
  hooks: true 
    });

Kid.belongsTo(Toy, {
    as: 'amor',
    foreignKey: {
      name: 'toyId',
      allowNull: false,
    },
    foreignKeyConstraint: true,
  });

export default Kid;