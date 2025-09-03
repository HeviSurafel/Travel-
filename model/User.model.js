const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      validate: {
        validator: function (v) {
          return /@gmail\.com$/.test(v);
        },
        message: (props) =>
          `${props.value} must be a valid Gmail address ending with @gmail.com`,
      },
    },
    password: { type: String, required: true, minlength: 6 },
    role: {
      type: String,
      enum: ["Admin", "Client", "Finance","SuperAdmin"],
      required: true,
      default: "Client",
    },
    address: { type: String },
    phoneNumber: { type: String, required: true },
    badge: { type: String, enum: ["Client", "Gold", "loyal", "Azo"], default: "Client" },
    profileImage: { type: String ,default:null},
    twoFactorEnabled: { type: Boolean, default: false },
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date },
   
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

// Compare passwords
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

// Virtual for donations
userSchema.virtual('donations', {
  ref: 'Payment',
  localField: '_id',
  foreignField: 'userId'
});

// Method to get donation summary


module.exports = mongoose.model("User", userSchema);