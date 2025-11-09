const mongoose=require("mongoose");

const expenseSchema=new mongoose.Schema({
      group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Group",
    required: true,
  },
  description: String, // e.g., "Dinner", "Hotel", etc.
  amount: {
    type: Number,
    required: true,
  },
  paidBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  splitAmong: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    share: {
      type: Number,
      required: true, // amount this user owes
    },
    isPaid: {
      type: Boolean,
      default: false, // whether this user has paid their share back to the payer
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  }
},{timestamps:true})

const Expense=mongoose.model("Expense",expenseSchema);

module.exports=Expense;