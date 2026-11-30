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
import { GameStatus, IGameSettings, ISnapShotQuestion, QuestionModel, QuestionType } from "../../enums";
import { IQuestion } from "./interfacfes/IQuestion";
import QuestionSet from "./QuestionSet";
import Host from "./Host";


class Question
  extends Model<
    InferAttributes<Question>,
    InferCreationAttributes<Question>
  >
  implements IQuestion
  {
    declare id: string;
    declare questionSetId: string;
    declare postition: number;
    declare type: QuestionType;
    declare prompt: string;
    declare payload: QuestionModel;
    declare timeLimitSeconds: number;
    declare explanation: CreationOptional<string>;
    declare createdAt: Date;
    declare updatedAt: CreationOptional<Date>;

      declare getQuestionSet: BelongsToGetAssociationMixin<QuestionSet>;
  declare setQuestionSet: BelongsToSetAssociationMixin<QuestionSet, string>;
  declare createQuestionSet: BelongsToCreateAssociationMixin<QuestionSet>;
  declare questionSet?: NonAttribute<QuestionSet>;

    declare static readonly associations: {
    host: Association<Question, Host>;
  };

    static associate(models: Models) {
    Question.belongsTo(models.QuestionSet, {
      as: "questionSet",
      foreignKey: "questionSetId",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

  }

  }



  Question.init(
  {
    id: {
      allowNull: false,
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: literal("uuid_generate_v4()"),
    },
    questionSetId: {
      allowNull: false,
      type: DataTypes.UUID,
    },
    postition: {
      allowNull: false,
      type: DataTypes.NUMBER,
    },
    type: {
      allowNull: false,
      type: DataTypes.JSONB,
    },
    prompt: {
      allowNull: false,
      type: DataTypes.STRING,
    },
    payload: {
      allowNull: false,
      type: DataTypes.JSONB,
    },
    timeLimitSeconds: {
      allowNull: false,
      type: DataTypes.NUMBER,
    },
    explanation: {
      allowNull: false,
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
  },
  {
    sequelize: connection,
    modelName: "Question",
    timestamps: true,
    paranoid: true,
  },
);

pushModelCallback(() => Question.associate(getTypedModels(connection)));

export default Question;
export type IQuestionAttribute = Attributes<Question>;