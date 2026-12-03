import {
  Association,
  Attributes,
  BelongsToCreateAssociationMixin,
  BelongsToGetAssociationMixin,
  BelongsToSetAssociationMixin,
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  literal,
  Model,
  NonAttribute,
} from "sequelize";
import connection from "../sequelize";
import GameSession from "./GameSession";
import { IPlayer } from "./interfaces/IPlayer";
import { pushModelCallback } from "./modelCallback";
import { getTypedModels, Models } from "./modelHelpers";
import PlayerAnswer from "./PlayerAnswer";

class Player
  extends Model<InferAttributes<Player>, InferCreationAttributes<Player>>
  implements IPlayer
{
  declare id: string;
  declare gameSessionId: string;
  declare nickname: string;
  declare reconnectTokenHash: string;
  declare finalScore: CreationOptional<number>;
  declare finalRank: CreationOptional<number>;
  declare joinedAt: CreationOptional<Date>;

  declare getGameSession: BelongsToGetAssociationMixin<GameSession>;
  declare setGameSession: BelongsToSetAssociationMixin<GameSession, string>;
  declare createGameSession: BelongsToCreateAssociationMixin<GameSession>;
  declare gameSession?: NonAttribute<GameSession>;

  declare static readonly associations: {
    gameSession: Association<GameSession, Player>;
    playerAnswer: Association<PlayerAnswer, Player>;
  };

  static associate(models: Models) {
    Player.belongsTo(models.GameSession, {
      as: "gameSession",
      foreignKey: "gameSessionId",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    Player.hasMany(models.PlayerAnswer, {
      as: "answers",
      foreignKey: "playerId",
    });
  }
}

Player.init(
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
    nickname: {
      allowNull: false,
      type: DataTypes.STRING,
    },
    reconnectTokenHash: {
      allowNull: false,
      type: DataTypes.STRING,
    },
    finalScore: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    finalRank: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    joinedAt: {
      allowNull: true,
      type: DataTypes.DATE,
    },
  },
  {
    sequelize: connection,
    modelName: "Player",
    timestamps: true,
  },
);

pushModelCallback(() => Player.associate(getTypedModels(connection)));

export default Player;
export type IPlayerAttribute = Attributes<Player>;
