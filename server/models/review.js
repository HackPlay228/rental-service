import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import { User } from './user.js';
import { Offer } from './offer.js';

class Review extends Model {}

Review.init({
  text: {
    type: DataTypes.STRING(1024),
    allowNull: false,
    validate: { 
      len: [5, 1024] 
    }
  },
  publishDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { 
      min: 1, 
      max: 5 
    }
  }
}, {
  sequelize,
  modelName: 'Review',
  tableName: 'reviews',
  timestamps: true
});

// Связи
Review.belongsTo(User, { 
  as: 'author', 
  foreignKey: 'userId',
  allowNull: false 
});

Review.belongsTo(Offer, { 
  foreignKey: 'offerId',
  allowNull: false 
});

// Обратные связи
User.hasMany(Review, { 
  foreignKey: 'userId' 
});

Offer.hasMany(Review, { 
  foreignKey: 'offerId' 
});

export { Review };