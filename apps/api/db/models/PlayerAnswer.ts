import {
  Association,
  Attributes,
  BelongsToCreateAssociationMixin,
  BelongsToGetAssociationMixin,
  BelongsToSetAssociationMixin,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  literal,
  Model,
  NonAttribute,
} from "sequelize";
import { IAnswerGiven } from "../../enums";
import connection from "../sequelize";
import GameSession from "./GameSession";
import { IPlayerAnswer } from "./interfaces/IPlayerAnswers";
import { pushModelCallback } from "./modelCallback";
import { getTypedModels, Models } from "./modelHelpers";
import Player from "./Player";

class PlayerAnswer
  extends Model<
    InferAttributes<PlayerAnswer>,
    InferCreationAttributes<PlayerAnswer>
  >
  implements IPlayerAnswer
{
  declare id: string;
  declare gameSessionId: string;
  declare playerId: string;
  declare questionIndex: number;
  declare questionId: string;
  declare answerGiven: IAnswerGiven;
  declare isCorrect: boolean;
  declare responseTime: number;
  declare rankAmongCorrect: number | null;
  declare pointAwarded: number;
  declare createdAt: Date;

  declare getGameSession: BelongsToGetAssociationMixin<GameSession>;
  declare setGameSession: BelongsToSetAssociationMixin<GameSession, string>;
  declare createGameSession: BelongsToCreateAssociationMixin<GameSession>;
  declare gameSession?: NonAttribute<GameSession>;

  declare getPlayer: BelongsToGetAssociationMixin<Player>;
  declare setPlayer: BelongsToSetAssociationMixin<Player, string>;
  declare createPlayer: BelongsToCreateAssociationMixin<Player>;
  declare player?: NonAttribute<Player>;

  declare static readonly associations: {
    playerAnswer: Association<GameSession, PlayerAnswer>;
    player: Association<Player, PlayerAnswer>;
  };

  static associate(models: Models) {
    PlayerAnswer.belongsTo(models.GameSession, {
      as: "gameSession",
      foreignKey: "gameSessionId",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    PlayerAnswer.belongsTo(models.Player, {
      as: "player",
      foreignKey: "playerId",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  }
}

PlayerAnswer.init(
  {
    id: {
      allowNull: false,
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: literal("uuid_generate_v4()"),
    },
    gameSessionId: {
      allowNull: false,
      type: DataTypes.UUID,
    },
    playerId: {
      allowNull: false,
      type: DataTypes.UUID,
    },
    questionIndex: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    questionId: {
      allowNull: true,
      type: DataTypes.UUID,
    },
    answerGiven: {
      allowNull: false,
      type: DataTypes.JSONB,
    },
    isCorrect: {
      allowNull: false,
      type: DataTypes.BOOLEAN,
    },
    responseTime: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    rankAmongCorrect: {
      allowNull: true,
      type: DataTypes.INTEGER,
    },
    pointAwarded: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    createdAt: {
      allowNull: true,
      type: DataTypes.DATE,
    },
  },
  {
    sequelize: connection,
    modelName: "PlayerAnswer",
    timestamps: true,
  },
);

pushModelCallback(() => PlayerAnswer.associate(getTypedModels(connection)));

export default PlayerAnswer;
export type IPlayerAnswerAttribute = Attributes<PlayerAnswer>;
