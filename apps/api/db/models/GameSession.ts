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
  BelongsToGetAssociationMixin,
  BelongsToSetAssociationMixin,
  BelongsToCreateAssociationMixin,
  NonAttribute,
  literal,
} from "sequelize";
import connection from "../sequelize";
import { connect } from "node:http2";
import { pushModelCallback } from "./modelCallback";
import { getTypedModels, Models } from "./modelHelpers";
import { IGameSession } from "./interfacfes/IGameSession";
import { GameStatus, IGameSettings, ISnapShotQuestion } from "../../enums";
import Host from "./Host";
import QuestionSet from "./QuestionSet";
import Player from "./Player";

class GameSession
  extends Model<
    InferAttributes<GameSession>,
    InferCreationAttributes<GameSession>
  >
  implements IGameSession
{
  declare id: string;
  declare hostId: string;
  declare questionSetId: CreationOptional<string>;
  declare questionsSnapshot: CreationOptional<ISnapShotQuestion[]>;
  declare joinCode: string;
  declare mode: string;
  declare status: GameStatus;
  declare settings: IGameSettings;
  declare createdAt: Date;
  declare startedAt: CreationOptional<Date>;
  declare endedAt: CreationOptional<Date>;

  declare getHost: BelongsToGetAssociationMixin<Host>;
  declare setHost: BelongsToSetAssociationMixin<Host, string>;
  declare createHost: BelongsToCreateAssociationMixin<Host>;
  declare host?: NonAttribute<Host>;

  declare getQuestionSet: BelongsToGetAssociationMixin<QuestionSet>;
  declare setQuestionSet: BelongsToSetAssociationMixin<QuestionSet, string>;
  declare createQuestionSet: BelongsToCreateAssociationMixin<QuestionSet>;
  declare questionSet?: NonAttribute<QuestionSet>;

  declare static readonly associations: {
    host: Association<GameSession, Host>;
    questionSet: Association<GameSession, QuestionSet>;
    player: Association<GameSession, Player>;
  };

  static associate(models: Models) {
    GameSession.belongsTo(models.Host, {
      as: "host",
      foreignKey: "hostId",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    GameSession.belongsTo(models.QuestionSet, {
      as: "questionSet",
      foreignKey: "questionSetId",
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });

    GameSession.hasMany(models.Player, {
      as: "player",
      foreignKey: "gameSessionId",
    });

    GameSession.hasMany(models.PlayerAnswer, {
      as: "playerAnswer",
      foreignKey: "gameSessionId",
    });
  }
}

GameSession.init(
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
    questionSetId: {
      allowNull: true,
      type: DataTypes.UUID,
    },
    questionsSnapshot: {
      allowNull: true,
      type: DataTypes.JSONB,
    },
    joinCode: {
      allowNull: false,
      type: DataTypes.STRING,
    },
    mode: {
      allowNull: false,
      type: DataTypes.STRING,
    },
    status: {
      allowNull: false,
      type: DataTypes.STRING,
    },
    settings: {
      allowNull: true,
      type: DataTypes.JSONB,
    },
    createdAt: {
      allowNull: false,
      type: DataTypes.DATE,
    },
    startedAt: {
      allowNull: true,
      type: DataTypes.DATE,
    },
    endedAt: {
      allowNull: true,
      type: DataTypes.DATE,
    },
  },
  {
    sequelize: connection,
    modelName: "GameSession",
    timestamps: true,
    paranoid: true,
  },
);

pushModelCallback(() => GameSession.associate(getTypedModels(connection)));

export default GameSession;
export type IGameSessionAttribute = Attributes<GameSession>;


// is question id a fk, and what is the correct datattype for answer given