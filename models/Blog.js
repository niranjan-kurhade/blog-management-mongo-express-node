const mongoose = require('mongoose');

// Custom validator function
const publishedAtValidator = function(value) {
  if (this.isPublished && !value) {
    return false;
  }
  return true;
};

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    minlength: [5, 'Title must be at least 5 characters long'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    minlength: [20, 'Content must be at least 20 characters long']
  },
  author: {
    type: String,
    required: [true, 'Author is required'],
    match: [/^[A-Za-z\s]+$/, 'Author name can only contain letters and spaces']
  },
  category: {
    type: String,
    enum: {
      values: ['tech', 'lifestyle', 'education', 'travel'],
      message: 'Category must be one of: tech, lifestyle, education, travel'
    },
    default: 'tech'
  },
  views: {
    type: Number,
    default: 0,
    min: [0, 'Views cannot be negative']
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  publishedAt: {
    type: Date,
    validate: {
      validator: publishedAtValidator,
      message: 'publishedAt is required when isPublished is true'
    }
  }
}, {
  timestamps: true,
  versionKey: false
});

// Pre-save middleware to set publishedAt when isPublished becomes true
blogSchema.pre('save', function(next) {
  if (this.isPublished && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

module.exports = mongoose.model('Blog', blogSchema);
