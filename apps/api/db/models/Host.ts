import {
  CreationOptional,
  HasManyAddAssociationMixin,
  HasManyGetAssociationsMixin,
  HasManyRemoveAssociationMixin,
  HasManySetAssociationsMixin,
  InferAttributes,
  InferCreationAttributes,
  Model,
  DataTypes,
  Attributes,
  Association,
  HasManyHasAssociationMixin,
  HasManyCountAssociationsMixin,
  HasManyCreateAssociationMixin,
  literal,
} from "sequelize";
import connection from "../sequelize";
import { pushModelCallback } from "./modelCallback";
import { getTypedModels, Models } from "./modelHelpers";
import { IHost } from "./interfacfes/IHost";
import  GameSession  from './GameSession';
import QuestionSet from "./QuestionSet";

class Host
  extends Model<InferAttributes<Host>, InferCreationAttributes<Host>>
  implements IHost
{
  declare id: string;
  declare email: string;
  declare password_hash: string;
  declare display_name: CreationOptional<string>;
  declare createdAt: Date;
  declare updatedAt: Date;

  declare getGameSession: HasManyGetAssociationsMixin<GameSession>;
  declare addGameSession: HasManyAddAssociationMixin<GameSession, string>;
  declare setGameSession: HasManySetAssociationsMixin<GameSession, string>;
  declare removeGameSession: HasManyRemoveAssociationMixin<
    GameSession,
    string
  >;
  declare hasGameSession: HasManyHasAssociationMixin<GameSession, string>;
  declare countGameSession: HasManyCountAssociationsMixin;
  declare createGameSession: HasManyCreateAssociationMixin<GameSession>;



   declare getQuestionSet: HasManyGetAssociationsMixin<QuestionSet>;
  declare addQuestionSet: HasManyAddAssociationMixin<QuestionSet, string>;
  declare setQuestionSet: HasManySetAssociationsMixin<QuestionSet, string>;
  declare removeQuestionSet: HasManyRemoveAssociationMixin<
    QuestionSet,
    string
  >;
  declare countQuestionSet: HasManyCountAssociationsMixin;
  declare createQuestionSet: HasManyCreateAssociationMixin<GameSession>;

  declare static associations: {
    gameSessions: Association<Host, GameSession>;
    questionSets: Association<Host, QuestionSet>;
  };

  static associate(models: Models) {
    Host.hasMany(models.GameSession, {
      as: 'gameSessions',
      foreignKey: 'hostId',
      constraints: false,
    });
    Host.hasMany(models.QuestionSet, {
      as: 'questionSets',
      foreignKey: 'hostId',
      constraints: false
    }
  )
  }
}

Host.init(
  {
    id: {
      allowNull: false,
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: literal("uuid_generate_v4()"),
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    password_hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    display_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize: connection,
    modelName: "Host",
    timestamps: true,
    paranoid: true,
  },
);

pushModelCallback(() => Host.associate(getTypedModels(connection)));

export default Host;
export type IHostAttributes = Attributes<Host>;
