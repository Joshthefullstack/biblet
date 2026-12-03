import {
  Association,
  Attributes,
  BelongsToCreateAssociationMixin,
  BelongsToGetAssociationMixin,
  BelongsToSetAssociationMixin,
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
  NonAttribute,
} from "sequelize";
import connection from "../sequelize";
import GameSession from "./GameSession";
import Host from "./Host";
import { IQuestionSet } from "./interfaces/IQuestionSet";
import { pushModelCallback } from "./modelCallback";
import { getTypedModels, Models } from "./modelHelpers";

class QuestionSet
  extends Model<
    InferAttributes<QuestionSet>,
    InferCreationAttributes<QuestionSet>
  >
  implements IQuestionSet
{
  declare id: string;
  declare hostId: string;
  declare title: string;
  declare description: CreationOptional<string>;
  declare createdAt: Date;
  declare updatedAt: CreationOptional<Date>;
  declare deletedAt: CreationOptional<Date>;

  declare getHost: BelongsToGetAssociationMixin<Host>;
  declare setHost: BelongsToSetAssociationMixin<Host, string>;
  declare createHost: BelongsToCreateAssociationMixin<Host>;
  declare host?: NonAttribute<Host>;

  declare getGameSession: HasManyGetAssociationsMixin<GameSession>;
  declare addGameSession: HasManyAddAssociationMixin<GameSession, string>;
  declare setGameSession: HasManySetAssociationsMixin<GameSession, string>;
  declare removeGameSession: HasManyRemoveAssociationMixin<GameSession, string>;
  declare hasGameSession: HasManyHasAssociationMixin<GameSession, string>;
  declare countGameSession: HasManyCountAssociationsMixin;
  declare createGameSession: HasManyCreateAssociationMixin<GameSession>;

  declare static readonly associations: {
    host: Association<QuestionSet, Host>;
  };

  static associate(models: Models) {
    QuestionSet.belongsTo(models.Host, {
      as: "host",
      foreignKey: "hostId",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    QuestionSet.hasMany(models.GameSession, {
      as: "gameSessions",
      foreignKey: "questionSetId",
    });

    QuestionSet.hasMany(models.Question, {
      as: "questions",
      foreignKey: "questionSetId",
    });
  }
}

QuestionSet.init(
  {
    id: {
      allowNull: false,
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: literal("uuid_generate_v4()"),
    },
    hostId: {
      allowNull: false,
      type: DataTypes.UUID,
    },
    title: {
      allowNull: false,
      type: DataTypes.STRING,
    },
    description: {
      allowNull: true,
      type: DataTypes.STRING,
    },
    createdAt: {
      allowNull: false,
      type: DataTypes.DATE,
    },
    updatedAt: {
      allowNull: true,
      type: DataTypes.DATE,
    },
    deletedAt: {
      allowNull: true,
      type: DataTypes.DATE,
    },
  },
  {
    sequelize: connection,
    modelName: "QuestionSet",
    timestamps: true,
    paranoid: true,
  },
);

pushModelCallback(() => QuestionSet.associate(getTypedModels(connection)));

export default QuestionSet;
export type IQuestionSetAttribute = Attributes<QuestionSet>;
