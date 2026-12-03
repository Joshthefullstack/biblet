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
import { QUESTION_TYPES, QuestionModel, QuestionPayload, QuestionType } from "../../enums";
import connection from "../sequelize";
import Host from "./Host";
import { IQuestion } from "./interfaces/IQuestion";
import { pushModelCallback } from "./modelCallback";
import { getTypedModels, Models } from "./modelHelpers";
import QuestionSet from "./QuestionSet";

class Question
  extends Model<InferAttributes<Question>, InferCreationAttributes<Question>>
  implements IQuestion
{
  declare id: string;
  declare questionSetId: string;
  declare position: number;
  declare type: QuestionType;
  declare prompt: string;
  declare payload: QuestionPayload;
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
    position: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    type: {
      allowNull: false,
      type: DataTypes.ENUM(...QUESTION_TYPES),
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
      type: DataTypes.INTEGER,
    },
    explanation: {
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
  },
  {
    sequelize: connection,
    modelName: "Question",
    timestamps: true,
  },
);

pushModelCallback(() => Question.associate(getTypedModels(connection)));

export default Question;
export type IQuestionAttribute = Attributes<Question>;
