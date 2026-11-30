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
import { IPlayer } from "./interfacfes/IPlayer";
import GameSession from "./GameSession";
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
      as: "player",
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
      allowNull: true,
      type: DataTypes.NUMBER,
    },
    finalRank: {
      allowNull: true,
      type: DataTypes.NUMBER,
    },
    joinedAt: {
      allowNull: true,
      type: DataTypes.DATE,
    }
  },
  {
    sequelize: connection,
    modelName: "Player",
    timestamps: true,
    paranoid: true,
  },
);


pushModelCallback(() => Player.associate(getTypedModels(connection)));

export default Player;
export type IPlayerAttribute = Attributes<Player>;