const Expense=require("../models/expense");
const Group = require("../models/group");  // Assuming you have a Group model

async function expense(req, res) {
  const { groupId, description, amount, paidBy, splitUsers } = req.body;

  try {
    if (!groupId || !amount || !paidBy || !splitUsers?.length) {
      return res.status(400).json({ message: "All fields required" });
    }

    // Fetch group and its members
    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    const groupMemberIds = group.members.map(member => member.toString());

    // Check if paidBy is a member of the group
    if (!groupMemberIds.includes(paidBy)) {
      return res.status(400).json({ message: "Payer is not a member of the group" });
    }

    // Check if all split users are members of the group
    const invalidUsers = splitUsers.filter(
      su => !groupMemberIds.includes(su.userId)
    );

    if (invalidUsers.length > 0) {
      return res.status(400).json({
        message: "Some users in splitUsers are not members of the group",
        invalidUserIds: invalidUsers.map(u => u.userId)
      });
    }

    // Create expense
    const expense = await Expense.create({
      group: groupId,
      description,
      amount,
      paidBy,
      splitAmong: splitUsers.map(su => ({
        user: su.userId,
        share: su.share,
        isPaid: false
      }))
    });

    res.status(201).json({ message: "Expense added", expense });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


async function paid(req, res) {
  const { expenseId } = req.params;
  const userId = req.user._id;

  try {
    const expense = await Expense.findById(expenseId);
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    // Prevent self-payment
    if (expense.paidBy.toString() === userId.toString()) {
      return res.status(400).json({ message: "You don't need to pay yourself" });
    }

    const splitEntry = expense.splitAmong.find(s => s.user.toString() === userId.toString());
    if (!splitEntry) return res.status(400).json({ message: "User not part of split" });

    if (splitEntry.isPaid) {
      return res.status(400).json({ message: "Payment already marked" });
    }

    splitEntry.isPaid = true;
    await expense.save();

    res.status(200).json({ message: "Payment marked as done" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports={
    paid,expense
}
