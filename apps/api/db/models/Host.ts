import {
  Association,
  Attributes,
  CreationOptional,
  DataTypes,
  HasManyAddAssociationMixin,
  HasManyCountAssociationsMixin,
  HasManyCreateAssociationMixin,
  HasManyGetAssociationsMixin,
  HasManyHasAssociationMixin,
  HasManyRemoveAssociationMixin,
  HasManySetAssociationsMixin,
  InferAttributes,
  InferCreationAttributes,
  literal,
  Model,
} from "sequelize";
import connection from "../sequelize";
import GameSession from "./GameSession";
import { IHost } from "./interfaces/IHost";
import { pushModelCallback } from "./modelCallback";
import { getTypedModels, Models } from "./modelHelpers";
import QuestionSet from "./QuestionSet";

class Host
  extends Model<InferAttributes<Host>, InferCreationAttributes<Host>>
  implements IHost
{
  declare id: string;
  declare email: string;
  declare passwordHash: string;
  declare displayName: CreationOptional<string>;
  declare createdAt: Date;
  declare updatedAt: Date;

  declare getGameSession: HasManyGetAssociationsMixin<GameSession>;
  declare addGameSession: HasManyAddAssociationMixin<GameSession, string>;
  declare setGameSession: HasManySetAssociationsMixin<GameSession, string>;
  declare removeGameSession: HasManyRemoveAssociationMixin<GameSession, string>;
  declare hasGameSession: HasManyHasAssociationMixin<GameSession, string>;
  declare countGameSession: HasManyCountAssociationsMixin;
  declare createGameSession: HasManyCreateAssociationMixin<GameSession>;

  declare getQuestionSet: HasManyGetAssociationsMixin<QuestionSet>;
  declare addQuestionSet: HasManyAddAssociationMixin<QuestionSet, string>;
  declare setQuestionSet: HasManySetAssociationsMixin<QuestionSet, string>;
  declare removeQuestionSet: HasManyRemoveAssociationMixin<QuestionSet, string>;
  declare countQuestionSet: HasManyCountAssociationsMixin;
  declare createQuestionSet: HasManyCreateAssociationMixin<GameSession>;

  declare static associations: {
    gameSessions: Association<Host, GameSession>;
    questionSets: Association<Host, QuestionSet>;
  };

  static associate(models: Models) {
    Host.hasMany(models.GameSession, {
      as: "gameSessions",
      foreignKey: "hostId",
      constraints: true,
    });
    Host.hasMany(models.QuestionSet, {
      as: "questionSets",
      foreignKey: "hostId",
      constraints: true,
    });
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
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    displayName: {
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
