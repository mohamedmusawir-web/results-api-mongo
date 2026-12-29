//use icst_results

db.students.find({ marks: { $lt: 70 } })
db.students.find({ marks: { $gte: 60, $lte: 80 } })
db.students.countDocuments()
db.students.find().sort({ name: 1 })
db.students.find({ name: /^kavin$/i })

db.students.updateOne({ name: "Kavin" }, { $set: { marks: 82 } })
db.students.updateOne({ name: "Kavin" }, { $inc: { marks: -18 } })

db.students.aggregate([
  { $group: { _id: "$moduleCode", count: { $sum: 1 }, average: { $avg: "$marks" } } }
])

db.students.aggregate([
  { $lookup: { from: "modules", localField: "moduleCode", foreignField: "code", as: "module" } },
  { $project: { _id: 0, name: 1, marks: 1, "module.title": 1 } }
])

db.modules.createIndex({ code: 1 }, { unique: true })